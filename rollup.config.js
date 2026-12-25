import filesize from "rollup-plugin-filesize";
import babel from "@rollup/plugin-babel";
import commonjs from "@rollup/plugin-commonjs";
import resolve from "@rollup/plugin-node-resolve";
import replace from "@rollup/plugin-replace";
import sass from "rollup-plugin-sass";
import terser from "@rollup/plugin-terser";
import pkg from "./package.json";

const isDev = Boolean(process.argv.find((arg) => arg === "--configDev"));

const babelplugin = babel({
  extensions: ['.js', '.jsx', '.d.ts', '.ts', '.tsx'],
  babelHelpers: "bundled",
  exclude: pkg.commonjs
});
const commonjsplugin = commonjs({
  exclude: "node_modules/process-es6/**",
  include: pkg.commonjs
});
const replaceplugin = replace({
  preventAssignment: true,
  "process.env.NODE_ENV": isDev
    ? JSON.stringify("development")
    : JSON.stringify("production"),
});
const resolveplugin = resolve({
  extensions: ['.js', '.jsx', '.d.ts', '.ts', '.tsx'],
  mainFields: ["module", "jsnext:main", "browser"],
  browser: true,
  preferBuiltins: true
});
const sassplugin = sass({ insert: false });
const plugins = [
  sassplugin,
  resolveplugin,
  commonjsplugin,
  replaceplugin,
  babelplugin,
  filesize(),
]
// With a script tag, `Tourguide` is the class itself; the named exports stay available on it.
const globalClass = `(function (root) {
  var lib = root.Tourguide;
  if (lib && lib.default) root.Tourguide = Object.assign(lib.default, lib);
})(typeof globalThis !== "undefined" ? globalThis : self);`;
// eslint-disable-next-line import/no-anonymous-default-export
export default [{
  input: pkg.src,
  output: [{
    format: "iife",
    "name": "Tourguide",
    "strict": true,
    footer: globalClass,
    file: pkg.main
  }, {
    format: "iife",
    "name": "Tourguide",
    "strict": true,
    footer: globalClass,
    file: pkg.main.replace(".js", ".min.js"),
    plugins: [terser()]
  }],
  plugins: [
    // eslint({
    //   fix: true,
    //   include: [
    //     "./src/**",
    //   ]
    // }),
    ...plugins
  ]
}, {
  input: pkg.src,
  output: {
    format: "esm",
    file: pkg.module
  },
  plugins: plugins
}, {
  input: pkg.src,
  output: {
    format: "umd",
    "name": "Tourguide",
    footer: globalClass,
    file: pkg.module.replace(".esm.js", ".umd.js")
  },
  plugins: plugins
}];
