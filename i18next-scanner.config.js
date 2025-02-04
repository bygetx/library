module.exports = {
  input: ["src/**/*.{js,jsx,ts,tsx}"],
  output: "./locales",
  options: {
    debug: true,
    removeUnusedKeys: true,
    sort: true,
  },
  lngs: ["en", "ar"],
  defaultLng: "en",
  ns: ["translation"],
  defaultNs: "translation",
};
