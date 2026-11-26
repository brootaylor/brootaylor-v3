/**
 * rollup.config.mjs logic
 */

// Node modules...
import json from '@rollup/plugin-json';
import { nodeResolve } from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import terser from '@rollup/plugin-terser';

// Setting some directory path variables...
const src = './src/';
const dist = './dist/';

// Data...
import site from '../src/_data/site.js';

// Logged once here rather than in `primaryPlugins()`, which runs for every config
if (site.environment === 'production') {
  console.log('Production environment config - minifying JS');
}

/**
 * Main script plugin function (rules / logic)
 */
function primaryPlugins() {
  // Setting the plugins...
  const plugins = [json(), nodeResolve(), commonjs()];

  /**
   * 'Production' environment check
   * "environment" declared in _data/site.js
   */
  if (site.environment === 'production') {
    plugins.push(
      // JS minification
      terser(),
    );
  }
  return plugins;
}

/**
 * Vendor script plugin function (rules / logic)
 */
function vendorPlugins() {
  // Setting the plugins...
  const plugins = [json(), nodeResolve()];
  return plugins;
}

/**
 * Module config for <script type="module">
 * *****************************************
 * NOTE: Uses '.mjs' file extension for the input and output 'main' JS files. Denotes use of native ES6 modules.
 * REFS: https://v8.dev/features/modules#mjs, https://philipwalton.com/articles/using-native-javascript-modules-in-production-today/, https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules
 */
const moduleConfig = {
  input: {
    main: `${src}scripts/main-modules.mjs`,
  },
  output: {
    dir: `${dist}scripts/modules`,
    format: 'esm',
    entryFileNames: '[name].mjs',
    chunkFileNames: '[name]-[hash].mjs',
    sourcemap: true,
  },
  plugins: primaryPlugins(),
  watch: {
    clearScreen: false,
  },
};

/**
 * Vendor config for vendor / 3rd party scripts
 * *********************************************
 * This config literally spits out the vendor scripts supplied
 */
const configVendor = {
  input: {
    vendor: `${src}scripts/vendor.mjs`,
  },
  output: {
    dir: `${dist}scripts/vendor`,
    format: 'iife',
    entryFileNames: '[name].js',
    sourcemap: true,
  },
  plugins: vendorPlugins(),
  watch: {
    clearScreen: false,
  },
};

// `main.mjs` is always built, so Rollup always has something to build. Whether pages load it is up to
// `scriptsMain` in `_data/site.js` (see `components/chrome/scripts/scripts.njk`).
const configs = [moduleConfig];

// Vendor / 3rd party scripts: only built when pages load them (`scriptsMain` and `scriptsVendor`)
if (site.scriptsMain && site.scriptsVendor) {
  configs.push(configVendor);
}

// 'Spits' out / exports the necessary config stuff...
export default configs;
