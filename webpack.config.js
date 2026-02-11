const path = require('path');
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');

// Plugin instantiated OUTSIDE the config array
const analyzerPlugin = new BundleAnalyzerPlugin({
  analyzerMode: 'static',
  reportFilename: 'report.html',
  openAnalyzer: false
});

// This mimics Gatsby's multi-compiler setup
const mainConfig = {
  name: 'main',
  entry: './src/app.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'app.bundle.js'
  },
  plugins: [analyzerPlugin]
};

const adminConfig = {
  name: 'admin',
  entry: './src/admin.js',
  output: {
    path: path.resolve(__dirname, 'dist/admin'),
    filename: 'admin.bundle.js'
  },
  plugins: [analyzerPlugin] // Same plugin instance
};

module.exports = [mainConfig, adminConfig];
