
const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  mode: "development",
  entry: "./index.js",
  output: {
    filename: "main.js",
    path: path.resolve(__dirname, "dist"),
    clean: true,
  },
  devServer: {
    static: { directory: path.join(__dirname, "dist") },
    port: 8080,
    open: true,
    hot: true,
    historyApiFallback: { index: "/index.html" },
  },
  module: {
    rules: [
      { test: /\.js$/, exclude: /node_modules/, use: { loader: "babel-loader" } },
      { test: /\.css$/i, use: ["style-loader", "css-loader"] },
      { test: /\.(png|jpe?g|gif|svg|webp)$/i, type: "asset/resource",
        generator: { filename: "assets/[name][ext]" } }
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./public/index.html",
      filename: "index.html",
      minify: false
    }),
  ],
  resolve: { extensions: [".js"] },
};
