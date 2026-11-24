import Image from '@11ty/eleventy-img';
import normalizeUrl from 'normalize-url';

/**
 * Fetch a blog's icon once, at build time, and save it with the site's own images.
 * Visitors' browsers then never request anything from another service (see the privacy page),
 * and the icons are saved for offline use like the site's other images.
 *
 * - The icons come from the 11ty IndieWeb avatar service, as 60×60 PNGs.
 * - They're shown at 24×24 (`styles/pages/_blogroll.scss`), so 48px is sharp on high-density screens.
 * - WebP is about a tenth of the PNG's size. The PNG is for browsers without WebP (eg. KaiOS 2.5).
 * - Fetched icons are cached for a year (in `.cache/`), like the photos and video thumbnails.
 * - Returns `null` if the icon can't be fetched. That card then shows without an icon, rather than
 *   the whole build failing.
 */
const getFavicon = async (url) => {
  // Readable, predictable filenames, eg. `adactio.com-48.webp`
  const { hostname } = new URL(url);

  try {
    return await Image(
      `https://v1.indieweb-avatar.11ty.dev/${encodeURIComponent(url)}/`,
      {
        widths: [48],
        formats: ['webp', 'png'],
        urlPath: '/assets/images/blogroll/',
        outputDir: './dist/assets/images/blogroll/',
        filenameFormat: (hash, src, width, format) =>
          `${hostname}-${width}.${format}`,
        cacheOptions: {
          duration: '1y',
        },
        sharpWebpOptions: {
          quality: 80,
        },
      },
    );
  } catch {
    console.warn(
      `[blogroll] No icon available for ${url}. Showing its card without one.`,
    );
    return null;
  }
};

export default {
  layout: 'layouts/blogroll.njk',
  eleventyComputed: {
    // Adds a cleansed URL and a self-hosted icon to each blog in `blogroll.11tydata.json`
    blogData: async ({ blogs }) =>
      Promise.all(
        blogs.map(async (rawBlogInfo) => ({
          ...rawBlogInfo,
          // eg. `adactio.com`, shown under the blog's name
          cleansedUrl: normalizeUrl(rawBlogInfo.url, { stripProtocol: true }),
          // Image details from eleventy-img (or `null`), used in `blogroll.md`
          favicon: await getFavicon(rawBlogInfo.url),
        })),
      ),
  },
};
