import path from "node:path";
import url from "node:url";
import HtmlWebpackPlugin from "html-webpack-plugin";

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export default {
  entry: {
    app: "./src/index.js",
  },
  // experiments: {
  //   html: true
  // },
  output: {
    filename: "[name].bunlder.js",
    htmlFilename: "index.html",
    path: path.resolve(__dirname, "dist"),
    clean: true,
    // html: {
    //   meta: {
    //     charset: "UTF-8",
    //     viewport: "width=device-width initial-scale=1"
    //   },
    //   title: "Production"
    // }
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./src/template.html",
    }),
  ],
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },
    ],
  },
};
