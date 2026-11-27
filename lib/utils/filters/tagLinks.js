import { tagSlug } from '../tags/tagSlug.js';

// `tagLinks` filter: a post's `category:` values, tidied, keeping only the tags that have a page
// (`collections.tagPages`), as `{ slug, label }`, in the post's own order.
// Tags below the `minPosts` threshold are left out, so there's never a link to a page that doesn't exist,
// and a tag written two ways (eg. `tech` and `technology`) appears once.
// {{ category | tagLinks(collections.tagPages) }}

export const tagLinks = (category, tagPages = []) => {
  const pagesBySlug = new Map(tagPages.map((tag) => [tag.slug, tag]));
  const slugs = new Set([].concat(category ?? []).map(tagSlug));

  return [...slugs]
    .filter((slug) => pagesBySlug.has(slug))
    .map((slug) => ({ slug, label: pagesBySlug.get(slug).label }));
};
