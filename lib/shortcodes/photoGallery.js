import Image from '@11ty/eleventy-img';

// How wide a photo is shown, so the browser downloads the right size (measured against the CSS, 2026-11-24):
// - up to 639px: 90vw (`.wrapper` padding is 5vw on each side)
// - 640px–966px: the screen minus 4rem (the padding has reached its 2rem maximum)
// - 967px and wider: 902px (`.photos figure { max-width: 90ch }`, plus the padding)
// Update it if the page padding or the photo `max-width` changes.
const photoSizes =
  '(min-width: 967px) 902px, (min-width: 40em) calc(100vw - 4rem), 90vw';

/**
 * Get HTML `picture` element for cached image
 *
 * Usage: {% photo "path/to/image.jpg", "class", "Alt text.", "lazy" %}
 *
 * @param {string} src     Path to the source image
 * @param {string} cls     Class name(s) for the `<img>`
 * @param {string} alt     Alt text (required - an empty string is fine for decorative images)
 * @param {string} loading Optional. `"lazy"` delays downloading the image until it's close to
 *                         being scrolled into view. Leave it off (the default, `"eager"`) for the
 *                         first photo on a page: it's usually the largest thing on screen, and
 *                         lazy-loading it would make the page look slower to load. Without
 *                         `"lazy"`, the photo also gets `fetchpriority="high"`, so leave it off
 *                         for that one photo only.
 */
export const photoGallery = async (src, cls, alt, loading = 'eager') => {
  let metadata = await Image(src, {
    widths: [480, 960, 1200],
    formats: ['webp', 'jpeg'],
    urlPath: '/assets/images/posts/photos/',
    outputDir: './dist/assets/images/posts/photos/',
    cacheOptions: {
      duration: '1y',
    },
    sharpWebpOptions: {
      quality: 80,
    },
    sharpJpegOptions: {
      quality: 80,
    },
  });

  let imageAttributes = {
    class: cls,
    alt,
    sizes: photoSizes,
  };

  // Photos further down the page: download them only when needed (`loading`), and let the browser
  // decode them without holding up other work on the page (`decoding`).
  if (loading === 'lazy') {
    imageAttributes.loading = 'lazy';
    imageAttributes.decoding = 'async';
  } else {
    // The first photo (the only one without "lazy"): usually the largest thing on screen, so it's
    // downloaded ahead of other images. Only one per page, as raising more than one cancels out the benefit.
    imageAttributes.fetchpriority = 'high';
  }

  // You bet we throw an error on missing alt in `imageAttributes` (alt="" works okay)
  return Image.generateHTML(metadata, imageAttributes, {
    whitespaceMode: 'inline',
  });
};
