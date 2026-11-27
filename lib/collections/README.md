# Collections

[Collection scripts](https://www.11ty.dev/docs/collections/) live in this directory. Each one is registered in `.eleventy.js` and used by a landing page in `src/_content/landings/`:

* `postWriting`, `postNotes`, `postBookmarks` and `postPhotos` list that type of post, newest first.
* `pageProjects` lists the projects in the order set by each project's `project.order` value.
* `tagPages` lists the tags used on enough posts (`minPosts` in `lib/utils/tags/tagSettings.js`), A–Z, each with its posts newest first. It's used by `_includes/collections/tagIndex.njk` (the A–Z list on `/tags`), `landings/tags/tag.md` (one page per tag, listed by `_includes/collections/tagPosts.njk`) and the `tagLinks` filter.

The feed (`src/feed.njk`) and service worker use Eleventy's built-in `post` tag collection instead, which holds every type of post.
