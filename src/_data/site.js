import { DateTime } from 'luxon';
const isLocal = process.env.LOCAL_ENV === 'true'; // Check if running in local environment (https://www.11ty.dev/docs/data-global-scope/#environment-variables)

export default {
  name: 'Bruce Taylor',
  short_name: 'BWT',
  metaTitle: 'Bruce Taylor • Web Developer & UI Engineer',
  metaDescription: 'Bruce Taylor',
  metaImage: '/assets/images/common/broo-social-square-600.jpg',
  metaImageAlt: 'Profile picture of Bruce Taylor',
  logoAlt: 'Site logo for Bruce Taylor',
  lang: 'en-gb',
  start_url: '/',
  display: 'standalone',
  rootUrl: isLocal ? process.env.LOCAL_ENV_URL : process.env.URL || '',
  environment: process.env.NODE_ENV,
  logo: '/assets/images/common/logo.png',
  theme_color_android: '#212227',
  theme_color_ios: '#212227',
  background_color_android: '#ffffff',
  accent_color: '#212227',
  favicon: '/assets/ico/favicon.ico',
  icon: '/assets/ico/apple-touch-icon.png',
  icon_192: '/assets/ico/android-chrome-192x192.png',
  icon_512: '/assets/ico/android-chrome-512x512.png',
  icon_maskable_196: '/assets/ico/android-chrome-maskable-196x196.png', // Maskable icon for Android devices (https://web.dev/maskable-icon-audit/),
  icon_maskable_512: '/assets/ico/android-chrome-maskable-512x512.png', // Maskable icon for Android devices (https://web.dev/maskable-icon-audit/)
  twitter: '@brootaylor', // Twitter handle
  robotsCrawl: true, // Allow search engine robots to crawl site
  aiCrawl: false, // Allow AI robots to crawl site and train AI models
  botHoneypot: true, // Honeypot hidden link added to DOM to catch bots
  analyticsUrchin: '', // Analytics urchin uses this value
  scriptsVendor: false, // If using vendor (ie. 3rd party) scripts
  scriptsMain: true, // If using any `main` scripts on the site (eg. honeypot link, service worker registration, colour scheme choice, click-to-load videos)
  scriptsServiceworker: true, // If using a service worker
  colourSchemeChoice: true, // Light / Dark / System choice (footer and Accessibility page). Off = the site just follows the device setting. Needs `scriptsMain`
  dateTimeNow: DateTime.local().toFormat('dd LLLL yyyy @ t'), // Build date, shown on About, Me and humans.txt
  timeCurrent: DateTime.local().diff(DateTime.local(1982, 5, 25)).milliseconds, // Build stamp for `<meta name="build">` only. CSS/JS cache-busting uses `assetVersion.js` instead, so it doesn't change on every build
  siteMessage: false, // A message 'bar' appears on the pages
  siteTheme: 'theme-default', // Eg. if wanting to theme site to support Ukraine `theme-ukraine`
  socialMedia: [
    'https://www.linkedin.com/in/brootaylor',
    'https://bsky.app/profile/brootaylor.com',
    'https://mastodon.social/@brootaylor',
    'https://twitter.com/brootaylor',
    'https://github.com/brootaylor',
  ],
  author: {
    name: 'Bruce Taylor',
    job: 'Web Developer & UI Engineer',
    description:
      'Bruce is a web developer and UI engineer based in England. This is his blog and portfolio site.',
    url: 'https://brootaylor.com',
    thumbnail:
      'https://brootaylor.com/assets/images/common/broo-social-square-600.jpg',
    email: 'brootaylor@gmail.com',
    // Used in the structured data (`components/chrome/schemas/`), so it's written once rather than in each file
    address: { locality: 'Crawley', region: 'West Sussex', country: 'GB' },
  },
};
