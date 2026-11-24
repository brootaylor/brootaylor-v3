/**
 * Dynamic module loading
 *
 * This is the site's main JavaScript entry point. Alongside it, a tiny colour scheme script runs inline in
 * the `<head>` (see `meta.njk`), because it has to run before the page is drawn. The Content Security Policy
 * allows scripts from this site, and inline scripts by their hash (`lib/utils/headers/contentSecurityPolicy.js`).
 *
 * Module scripts are deferred, so this runs once the HTML has been fully parsed, before `DOMContentLoaded`.
 */

import { version, name } from '../../package.json';

// Static imports: Rollup copies these straight into `main.mjs`, so they don't cost an extra request.
// They're small and needed on every page, or (like `replyByEmail`) too small to be worth a separate download.
import addHoneypotLink from './features/honeypot.mjs';
import registerServiceWorker from './features/serviceWorker.mjs';
import colourScheme from './features/colourScheme.mjs';
import replyByEmail from './components/replyByEmail.mjs';
import {
  annualSalary,
  dayRateOutside,
  dayRateInside,
} from './features/salary.mjs';

const versionPrintOut = `${name}.${version}`;
console.info(versionPrintOut);

// Features switched on in `_data/site.js`. `base.njk` passes them on as `data-` attributes on `<html>`.
const rootElement = document.documentElement;

// Hidden link that catches scraper bots (see ./features/honeypot.mjs)
if (rootElement.hasAttribute('data-honeypot')) {
  addHoneypotLink();
}

// Offline support. Only switched on for production builds (see ./features/serviceWorker.mjs)
if (rootElement.hasAttribute('data-service-worker')) {
  registerServiceWorker();
}

// Light / Dark / System colour scheme controls (see ./features/colourScheme.mjs)
if (rootElement.hasAttribute('data-colour-scheme')) {
  colourScheme();
}

// Salary expectations, for anyone curious enough to open the browser console (see ./features/salary.mjs).
// Imported at the top rather than downloaded separately: it's tiny, and a separate file cost an extra
// request on every page.
console.groupCollapsed("Bruce's salary expectations");
annualSalary();
dayRateOutside();
dayRateInside();
console.groupEnd();

// `<video-facade>` custom element: click-to-load embedded videos, eg. YouTube (see ./components/videoFacade.mjs)
// Only downloaded on pages that actually contain a video. Rollup outputs it as a separate chunk.
// Without JS (or in `nomodule` browsers) each video stays a plain link to the video on its own site.
if (document.querySelector('video-facade')) {
  import('./components/videoFacade.mjs').then(
    ({ default: defineVideoFacade }) => {
      defineVideoFacade();
    },
  );
}

// "Reply to this post by email" option on writing posts (see ./components/replyByEmail.mjs)
// Imported at the top rather than downloaded separately: it's only a few hundred bytes, and a separate
// request would make the email option appear later, possibly nudging the content below it.
// Without JS the email option stays hidden, and readers get the contact form link instead.
if (document.querySelector('[data-reply-email]')) {
  replyByEmail();
}

// Fills in the contact form's Subject field when a post links to it with `?subject=`
// (see ./components/contactSubject.mjs). Only downloaded when both are present, as a separate chunk.
if (
  document.querySelector('form[name="contact"]') &&
  new URLSearchParams(window.location.search).has('subject')
) {
  import('./components/contactSubject.mjs').then(
    ({ default: contactSubject }) => {
      contactSubject();
    },
  );
}

// `<my-tech-skill-set>` custom element (see ./components/myTechSkillSet.mjs)
// Only downloaded on pages that use it (currently just the About page), as a separate chunk.
if (document.querySelector('my-tech-skill-set')) {
  import('./components/myTechSkillSet.mjs').then(
    ({ default: defineMyTechSkillSet }) => {
      defineMyTechSkillSet();
    },
  );
}
