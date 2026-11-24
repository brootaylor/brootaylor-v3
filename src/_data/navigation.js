export default {
  mainnav: [
    {
      label: 'About',
      url: '/about',
      position: 2,
    },
    {
      label: 'Now',
      url: '/now',
      position: 3,
    },
    {
      label: 'Notes',
      url: '/notes',
      position: 4,
    },
    {
      label: 'Bookmarks',
      url: '/bookmarks',
      position: 5,
    },
    {
      label: 'Writing',
      url: '/writing',
      position: 6,
    },
    {
      label: 'Reading',
      url: '/reading',
      position: 7,
    },
    {
      label: 'Photos',
      url: '/photos',
      position: 8,
    },
    {
      label: 'Projects',
      url: '/projects',
      position: 9,
    },
    {
      label: 'Contact',
      url: '/contact',
      position: 10,
    },
  ],
  // Footer links (`components/global/footer/footer.njk`). Each item has a `label` and `url`, plus optionally:
  // - `icon`: shows that icon (`components/core/icons/svg_inline/icon--<icon>.njk`) instead of the label
  // - `external`: adds `rel="external"`; with `verified`, `rel="external me"` (says the profile is mine,
  //   which is what Mastodon checks to show a link as verified)
  // - `document`: not a page, so the service worker doesn't save it for offline use (eg. the RSS feed)
  // - `deleted`: shows the label crossed out (`<s>`), even if there's an icon, for an account I no longer use.
  //   Point `url` at a post that explains why. An optional `note` adds the reason as hidden text for screen
  //   readers, eg. `note: 'I think this is my final goodbye to Twitter.'`
  footernav: [
    {
      label: 'GitHub',
      url: 'https://github.com/brootaylor',
      icon: 'github',
      external: true,
      verified: true,
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/brootaylor',
      icon: 'linkedin',
      external: true,
      verified: true,
    },
    {
      label: 'Bluesky',
      url: 'https://bsky.app/profile/brootaylor.com',
      icon: 'bluesky',
      external: true,
      verified: true,
    },
    // {
    //   label: 'X',
    //   url: 'https://x.com/brootaylor',
    //   icon: 'x',
    //   external: true,
    //   verified: true,
    // },
    {
      label: 'Mastodon',
      url: 'https://mastodon.social/@brootaylor',
      icon: 'mastodon',
      external: true,
      verified: true,
    },
    {
      label: 'Flickr',
      url: 'https://www.flickr.com/photos/60226997@N06/',
      icon: 'flickr',
      external: true,
    },
    {
      label: 'RSS',
      url: '/feed.xml',
      icon: 'rss',
      document: true,
    },
  ],
};
