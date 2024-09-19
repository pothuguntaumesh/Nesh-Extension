const path = require("path");

module.exports = {
  mode: "development",
  entry: {
    content: "./src/content/content.js", // Path to your content.js
  },
  output: {
    filename: "content.js", // Output bundled content.js to public folder
    path: path.resolve(__dirname, "public"), // Output in public folder
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
        },
      },
    ],
  },
};
