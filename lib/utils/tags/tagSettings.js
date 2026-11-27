// tagSettings.js
//
// Settings for the tag pages (`/tags` and `/tags/<tag>`).
//
// Tags come from each post's `category:` list in its front matter. The values are tidied when the site
// builds (see `lib/utils/tags/tagSlug.js`), so the content files never need editing.
//
// You don't list tags here. Use any tag in a post's `category:` list: once `minPosts` posts use it, the next
// build gives it a page (`/tags/<tag>`), lists it on `/tags` and links it from those posts. Until then it stays
// in the front matter but isn't shown. Only add a tag here to merge another spelling into it, or to change how
// its name is shown.
//
//   minPosts  A tag gets its own page only when at least this many posts use it. Rarer tags stay in the
//             front matter, but aren't shown or linked anywhere (so no near-empty pages).
//   merge     Spellings that mean the same thing, mapped onto the one to use. Write both sides in the tidy
//             form: lowercase, with hyphens between words.
//   labels    Display text for tags that shouldn't show as plain lowercase words (eg. acronyms). Every
//             other tag shows as its words, eg. `web-development` → "web development".

export const tagSettings = {
  minPosts: 3,

  merge: {
    covid19: 'covid-19',
    drums: 'drumming',
    friends: 'friend',
    funny: 'humour',
    inspirational: 'inspiration',
    jobs: 'job',
    llms: 'llm',
    machinelearning: 'machine-learning',
    memory: 'memories',
    quotes: 'quote',
    tech: 'technology',
    websites: 'website',
  },

  labels: {
    ai: 'Ai',
    'covid-19': 'COVID-19',
    css: 'CSS',
    f1: 'F1',
    html: 'HTML',
    llm: 'LLM',
    uk: 'UK',
    usa: 'USA',
    ux: 'UX',
  },
};
