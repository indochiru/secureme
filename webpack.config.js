const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = {
    mode: 'production',
    entry: {
        background: './src/background/background.ts',
        popup: './src/popup/popup.tsx',
        options: './src/options/options.tsx',
        'content-scripts/password-strength': './src/content-scripts/password-strength.ts',
        'content-scripts/ad-blocker': './src/content-scripts/ad-blocker.ts',
        'content-scripts/link-safety': './src/content-scripts/link-safety.ts',
        'content-scripts/download-protector': './src/content-scripts/download-protector.ts',
        'content-scripts/downloader': './src/content-scripts/downloader.ts',
    },
    output: {
        filename: '[name].js',
        path: path.resolve(__dirname, 'dist'),
    },
    resolve: {
        extensions: ['.ts', '.tsx', '.js', '.jsx', '.css'],
    },
    module: {
        rules: [
            {
                test: /\.tsx?$/,
                use: 'ts-loader',
                exclude: /node_modules/,
            },
            {
                test: /\.css$/,
                use: [MiniCssExtractPlugin.loader, 'css-loader'],
            }
        ],
    },
    plugins: [
        new CleanWebpackPlugin(),
        new MiniCssExtractPlugin({
            filename: 'styles.css',
        }),
        new CopyWebpackPlugin({
            patterns: [
                { from: 'manifest.json', to: 'manifest.json' },
                { from: 'rules.json', to: 'rules.json' },
                { from: 'src/popup/popup.html', to: 'popup.html' },
                { from: 'src/options/options.html', to: 'options.html' },
            ],
        }),
    ],
    devtool: 'source-map',
    optimization: {
        minimize: true,
    },
};