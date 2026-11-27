---
# One page per tag: Eleventy makes a page for each entry in the `tagPages` collection
# (see `lib/collections/tagPages.js`), with that entry available as `tag`
pagination:
  data: collections.tagPages
  size: 1
  alias: tag
  # Every tag page goes into `collections.all` (by default only the first would), so the sitemap lists them all
  addAllPagesToCollections: true
permalink: "/tags/{{ tag.slug }}.html"

eleventyComputed:
  title: "Tagged: {{ tag.label }}"
  # Populates the `meta description` for a page
  summary: "Posts tagged {{ tag.label }}: writing, notes, bookmarks and photos, newest first."
bodyClass: "tags-tag"
changefreq: "weekly"
priority: "0.6"

date: 2026-11-26T18:14:11Z
---

{# The tag's posts - see _includes/collections/tagPosts.njk #}
{% include "collections/tagPosts.njk" %}
