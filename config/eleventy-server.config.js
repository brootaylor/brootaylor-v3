export default {
  // Eleventy Dev Server options. Most are the defaults; `watch` is set for this site.

  // Whether the live reload snippet is used
  liveReload: true,

  // Whether DOM diffing updates are applied where possible instead of page reloads
  domDiff: true,

  // The starting port number
  // Will increment up to (configurable) 10 times if a port is already in use.
  port: 8080,

  // Additional files to watch that will trigger server updates
  // Accepts an Array of file paths or globs (passed to `chokidar.watch`).
  // Works great with a separate bundler writing files to your output folder.
  // e.g. `watch: ["_site/**/*.css"]`
  // Reload when Sass writes new CSS or Rollup writes new scripts (`npm run dev` runs both in watch mode)
  watch: ['dist/**/*.css', 'dist/scripts/**/*.mjs'],

  // Show local network IP addresses for device testing
  showAllHosts: false,

  // Use a local key/certificate to opt-in to local HTTP/2 with https
  https: {
    // key: "./localhost.key",
    // cert: "./localhost.cert",
  },

  // Change the default file encoding for reading/serving files
  encoding: 'utf-8',
};
