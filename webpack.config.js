const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyPlugin = require('copy-webpack-plugin'); // <--- ADD THIS LINE

module.exports = {
  entry: {
    popup: './src/popup.ts', // Verify these entry points match your src folder
    background: './src/background.ts',
    content: './src/content.ts' 
  },
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].js',
  },
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
    ],
  },
  resolve: {
    extensions: ['.ts', '.js'],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/popup.html', // Ensure you have a popup.html in src
      filename: 'popup.html',
    }),
    // ADD THIS BLOCK ----------------
    new CopyPlugin({
      patterns: [
        { from: "manifest.json", to: "." },
        { from: "icons", to: "icons" }, // Copies your icons folder
        { from: "rules.json", to: ".", noErrorOnMissing: true } // Copies rules if they exist
      ],
    }),
    // -------------------------------
  ],
};