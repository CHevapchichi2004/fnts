import webpack from 'webpack'
import path from 'path'
import HtmlWebpackPlugin from 'html-webpack-plugin'
import Minicssextractplugin from 'mini-css-extract-plugin'
import Reactrefreshtypescript from 'react-refresh-typescript'
import ReactRefreshWebpackPlugin from '@pmmmwh/react-refresh-webpack-plugin'
import CopyWebpackPlugin from 'copy-webpack-plugin'

interface envVars {
    mode: 'production' | 'development',
    port: number
}

interface WebpackConfig extends webpack.Configuration {
    devServer?: {
        port?: number
        open?: boolean
        historyApiFallback?: boolean
        hot?: boolean
        static?: {
            directory: string
        }
    }
}

export default function buildWebpack(env: envVars) {
    const isDev = env.mode === 'development'
    const config: WebpackConfig = {
        mode: env.mode ?? 'development',
        entry: path.resolve(__dirname, 'src', 'index.tsx'),
        output: {
            filename: 'bundle.[contenthash].js',
            path: path.resolve(__dirname, 'build'),
            publicPath: '/',
            clean: true
        },

        plugins: isDev ? [
            new HtmlWebpackPlugin({
                template: path.resolve(__dirname, 'public', 'index.html')
            }),
            new webpack.ProgressPlugin(),
            new ReactRefreshWebpackPlugin(),
            new CopyWebpackPlugin({
                patterns: [
                    {
                        from: path.resolve(__dirname, 'public', 'images'),
                        to: path.resolve(__dirname, 'build', 'images'),
                        noErrorOnMissing: true,
                    },
                ],
            }),

        ] : [
            new HtmlWebpackPlugin({
                template: path.resolve(__dirname, 'public', 'index.html')
            }),
            new Minicssextractplugin({
                filename: 'css/[name].[contenthash:8].css',
                chunkFilename: 'css/[id].[contenthash:8].css'
            }),
            new CopyWebpackPlugin({
                patterns: [
                    {
                        from: path.resolve(__dirname, 'public', 'images'),
                        to: path.resolve(__dirname, 'build', 'images'),
                        noErrorOnMissing: true,
                    },
                ],
            }),
        ],
        module: {
            rules: [
                {
                    test: /\.css$/i,
                    use: [isDev ? 'style-loader' : Minicssextractplugin.loader, 'css-loader']
                },
                {
                    test: /.(ts|tsx)$/i,
                    use: [{
                        loader: 'ts-loader',
                        options: isDev ? {
                            getCustomTransformers: () => ({
                                before: [Reactrefreshtypescript()],
                            }),
                            transpileOnly: true,
                        } : undefined
                    }],
                    exclude: /node_modules/
                },
            ]
        },

        resolve: {
            extensions: ['.tsx', '.ts', '.js']
        },
        // devtool: isDev ? 'eval-source-map' : 'source-map',
        devServer: isDev ? {
            historyApiFallback: true,
            port: env.port ?? 7777,
            open: true,
            hot: true,


        } : undefined,

    }


    return config
}
