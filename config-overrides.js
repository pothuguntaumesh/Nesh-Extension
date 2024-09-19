const path = require("path");

module.exports = function override(config, env) {
  // Add content script as an entry point
  config.entry = {
    main: config.entry,
    content: "./src/content/content.js", // Entry for content.js
  };

  // Output bundled files to the 'build' folder with proper names
  config.output = {
    ...config.output,
    filename: "static/js/[name].js",
    path: path.resolve(__dirname, "build"),
  };

  return config;
};
