// This plugin is used to provide cross-domain support for workers.
// https://github.com/webpack/webpack/discussions/14648#discussioncomment-1604202
// by https://github.com/piotr-oles

const { RuntimeGlobals, RuntimeModule } = require('webpack');

class CorsWorkerPublicPathRuntimeModule extends RuntimeModule {
  constructor(publicPath) {
    super('publicPath', RuntimeModule.STAGE_BASIC);
    this.publicPath = publicPath;
  }

  /**
   * @returns {string} the runtime code that points the public path to the worker_public_path variable
   * @see file://./../../src/utils/CorsWorker.ts which calculates and injects the worker_public_path variable into the worker.
   */
  generate() {
    const { compilation, publicPath } = this;

    const publicPathValue = compilation.getPath(publicPath || '', {
      hash: compilation.hash || 'XXXX',
    });
    return `${RuntimeGlobals.publicPath} = __webpack_worker_public_path__ || '${publicPathValue}';`;
  }
}

// This webpack plugin detects usage of `import-scripts` chunk loading and adds the public path to the worker_public_path variable.
// It then adds the runtime code to the worker to set the public path to the worker_public_path variable.
// @see file://./../../src/utils/CorsWorker.ts which calculates and injects the worker_public_path variable into the worker.

class CorsWorkerPlugin {
  /**
   * @param {import('webpack').Compiler} compiler
   */
  apply(compiler) {
    compiler.hooks.compilation.tap(
      'CorsWorkerPlugin',
      /**
       * @param {import('webpack').Compilation} compilation
       */
      (compilation) => {
        const getChunkLoading = (chunk) => {
          const entryOptions = chunk.getEntryOptions();
          return entryOptions && entryOptions.chunkLoading !== undefined
            ? entryOptions.chunkLoading
            : compilation.outputOptions.chunkLoading;
        };
        const getChunkPublicPath = (chunk) => {
          const entryOptions = chunk.getEntryOptions();
          return entryOptions && entryOptions.publicPath !== undefined
            ? entryOptions.publicPath
            : compilation.outputOptions.publicPath;
        };

        compilation.hooks.runtimeRequirementInTree.for(RuntimeGlobals.publicPath).tap('CorsWorkerPlugin', (chunk) => {
          if (getChunkLoading(chunk) === 'import-scripts') {
            const publicPath = getChunkPublicPath(chunk);

            if (publicPath !== 'auto') {
              const module = new CorsWorkerPublicPathRuntimeModule(publicPath);
              compilation.addRuntimeModule(chunk, module);
              return true;
            }
          }
        });
      }
    );
  }
}

module.exports = CorsWorkerPlugin;
