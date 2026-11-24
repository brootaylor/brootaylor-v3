// Settings shared by every image the build makes with `@11ty/eleventy-img`: photos (`{% photo %}`), project
// thumbnails (`{% thumbnail %}`), video thumbnails (`{% video %}`) and the blogroll icons. Each one adds these
// with `...sharedImageOptions`, plus its own sizes, formats and folders.
// - `cacheOptions`: images downloaded from other sites (video thumbnails, blogroll icons) are kept in `.cache/`
//   and only downloaded again after a year. Eleventy Image ignores this for the site's own image files.
// - `sharpWebpOptions` / `sharpJpegOptions`: output quality (out of 100). Changing these changes the photos' file
//   names (they include a hash of these settings), so browsers and the service worker download them again.

export const sharedImageOptions = {
  cacheOptions: {
    duration: '1y',
  },
  sharpWebpOptions: {
    quality: 80,
  },
  sharpJpegOptions: {
    quality: 80,
  },
};
