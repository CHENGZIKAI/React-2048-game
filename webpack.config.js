const path = require('node:path');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = (_, argv = {}) => {
  const production = argv.mode === 'production';

  return {
    entry: './src/index.js',
    output: {
      path: path.resolve(__dirname, 'build'),
      filename: 'assets/app.[contenthash:8].js',
      assetModuleFilename: 'assets/[name].[contenthash:8][ext]',
      publicPath: './',
      clean: true
    },
    devtool: false,
    module: {
      rules: [
        {
          test: /\.jsx?$/,
          include: path.resolve(__dirname, 'src'),
          use: {
            loader: 'babel-loader',
            options: {
              babelrc: false,
              cacheDirectory: !production,
              configFile: false,
              presets: [
                ['@babel/preset-env', { modules: false }],
                ['@babel/preset-react', { runtime: 'automatic' }]
              ]
            }
          }
        },
        {
          test: /\.scss$/,
          use: [
            MiniCssExtractPlugin.loader,
            {
              loader: 'css-loader',
              options: {
                esModule: false,
                modules: {
                  localIdentName: production
                    ? '[hash:base64:8]'
                    : '[name]__[local]__[hash:base64:5]'
                }
              }
            },
            'sass-loader'
          ]
        },
        {
          test: /\.(?:png|jpe?g|gif|svg|mp3|ogg|woff2?)$/i,
          type: 'asset/resource'
        }
      ]
    },
    resolve: {
      extensions: ['.js', '.jsx']
    },
    optimization: {
      chunkIds: 'deterministic',
      moduleIds: 'deterministic'
    },
    plugins: [
      new HtmlWebpackPlugin({
        template: 'public/index.html',
        minify: production
      }),
      new MiniCssExtractPlugin({
        filename: 'assets/app.[contenthash:8].css'
      }),
      new CopyWebpackPlugin({
        patterns: [
          {
            from: 'public',
            globOptions: {
              ignore: ['**/index.html', '**/sitemap.xml']
            }
          }
        ]
      })
    ],
    devServer: {
      static: path.resolve(__dirname, 'build'),
      historyApiFallback: true,
      host: '127.0.0.1'
    },
    performance: {
      hints: production ? 'warning' : false,
      maxAssetSize: 512000,
      maxEntrypointSize: 512000
    }
  };
};
