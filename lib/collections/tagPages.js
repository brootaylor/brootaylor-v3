import { tagSettings } from '../utils/tags/tagSettings.js';
import { tagSlug, tagLabel } from '../utils/tags/tagSlug.js';

// `tagPages`: one entry per tag used on at least `minPosts` posts (lib/utils/tags/tagSettings.js), sorted A–Z by label.
// Each entry is `{ slug, label, posts }`, with the posts newest first.
// It covers every kind of post (the `post` tag: writing, notes, bookmarks and photos). Drafts aren't in
// it, as `eleventyExcludeFromCollections` keeps them out of `post`.
// Used by `_includes/collections/tagIndex.njk` (the A–Z list on `/tags`), `landings/tags/tag.md` (one page per
// tag, listed by `_includes/collections/tagPosts.njk`) and the `tagLinks` filter.

export const tagPages = (collection) => {
  const postsByTag = new Map();

  // Newest first, so each tag's posts come out in that order too
  for (const post of collection.getFilteredByTag('post').reverse()) {
    // `[].concat()` accepts a single value as well as a list. The Set means a post listing two spellings
    // of one tag (eg. `tech` and `technology`) counts once.
    const slugs = new Set([].concat(post.data.category ?? []).map(tagSlug));

    for (const slug of slugs) {
      if (!slug) continue; // an empty or punctuation-only value
      if (!postsByTag.has(slug)) postsByTag.set(slug, []);
      postsByTag.get(slug).push(post);
    }
  }

  return [...postsByTag]
    .filter(([, posts]) => posts.length >= tagSettings.minPosts)
    .map(([slug, posts]) => ({ slug, label: tagLabel(slug), posts }))
    .sort((a, b) => a.label.localeCompare(b.label, 'en-GB'));
};
