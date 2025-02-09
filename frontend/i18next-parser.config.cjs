// i18next-parser.config.js
module.exports = {
  // The input glob should include your TSX/TS/JS/JSX files
  input: ["src/**/*.{js,jsx,ts,tsx}"],

  // This is the output path pattern.
  // The placeholders $LOCALE and $NAMESPACE will be replaced by the language and namespace.
  // In this example, we assume your file names are 'translation.json' (for the default namespace)
  output: "src/translations/$LOCALE/translation.json",

  // List the locales you support. Here, we are mapping Arabic and English.
  locales: ["english", "arabic"],

  // Set your default locale (this is usually the primary language of your project)
  defaultLocale: "arabic",

  // Set keySeparator to false if your keys are not nested using a separator.
  contextSeparator: ".",
  // If a key is missing a translation, this default value will be used.
  defaultValue: "undefined",

  // Do not create old catalogs automatically.
  createOldCatalogs: false,

  // If you prefer not to keep keys that are no longer found in the source code.
  keepRemoved: false,

  // Formatting options
  indentation: 2,
  sort: true,

  // Optionally, if you are using namespaces (by default, i18next-parser uses "translation" as the namespace),
  // you can set a default namespace here. Since your output file is "translation.json", this fits.
  defaultNamespace: "translation",
};
