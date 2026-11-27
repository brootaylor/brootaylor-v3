import { tagSettings } from './tagSettings.js';

// `tagSlug`: turns one `category:` value into the tidy form used for tag page addresses and lookups.
// eg. "Web Development", "web_development" and "web-development" all become `web-development`.
// Anything listed in `merge` (lib/utils/tags/tagSettings.js) then becomes its replacement, eg. `tech` → `technology`.
// The `tagPages` collection and the `tagLinks` filter both use this, so they always agree.
//
// Only a–z and 0–9 are kept, so an accented letter (eg. é) would be dropped. No tag uses one today.

export const tagSlug = (value) => {
  const slug = String(value)
    .trim()
    .toLowerCase()
    // Any run of characters that isn't a letter or digit (spaces, underscores, quotes…) becomes one hyphen
    .replace(/[^a-z0-9]+/g, '-')
    // No hyphens left at either end
    .replace(/^-+|-+$/g, '');

  // `Object.hasOwn`: only the list's own entries count, so a tag called eg. "constructor" stays as it is
  return Object.hasOwn(tagSettings.merge, slug)
    ? tagSettings.merge[slug]
    : slug;
};

// `tagLabel`: the display text for a tidied tag. Its `labels` entry if it has one, otherwise its words
// (hyphens become spaces), eg. `css` → "CSS", `web-development` → "web development".

export const tagLabel = (slug) =>
  Object.hasOwn(tagSettings.labels, slug)
    ? tagSettings.labels[slug]
    : slug.replaceAll('-', ' ');
