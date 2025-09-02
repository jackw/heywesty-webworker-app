import { type Configuration } from 'webpack';
import { merge } from 'webpack-merge';

import grafanaConfig from './.config/webpack/webpack.config';
import CopyPlugin from 'copy-webpack-plugin';
import CorsWorkerPlugin from './.config/webpack/CorsWorkerPlugin';

const config = async (env): Promise<Configuration> => {
  const config = await grafanaConfig(env);

  return merge(config, {
    output: {
      library: {
        // This allows both the plugin and workers to load successfully in the browser. In SystemJS land (aka browser) window.define
        // is available, but window.define doesn't exist in the workers environment so UMD will fallback to global var definitions.
        type: 'umd',
      },
    },
    plugins: [
      new CorsWorkerPlugin(),
      // Uncomment this to copy the dist directory to the plugins-cdn-tools directory for local testing.
      // new CopyPlugin({
      //   patterns: [
      //     {
      //       context: __dirname,
      //       from: 'dist/',
      //       to: '/path/to/your/plugins-cdn-tools/data/heywesty-webworker-app/1.0.0/public/plugins/heywesty-webworker-app/',
      //       force: true,
      //     },
      //   ],
      // }),
    ],
    watchOptions: {
      ignored: ['**/node_modules', '**/dist/**'],
    },
  });
};
export default config;
