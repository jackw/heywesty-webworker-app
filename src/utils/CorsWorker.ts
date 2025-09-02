// This class is used to create a worker that can load across domains.
// It wraps the Worker class, injecting the variable __webpack_worker_public_path__ which is used
// internally by the CorsWorkerPlugin to set the public path for the worker.
// To use it, you need to import this class and pass it the workerUrl as the first argument.
//
// import { CorsWorker as Worker } from './corsWorker';
// const worker = new Worker(new URL('./worker.js', import.meta.url));

export class CorsWorker extends window.Worker {
  constructor(url: URL, options?: WorkerOptions) {
    const scriptUrl = url.toString();
    const scriptsBasePathUrl = new URL('.', url).toString();

    const importScripts = `importScripts('${scriptUrl}');`;
    const objectURL = URL.createObjectURL(
      new Blob([`__webpack_worker_public_path__ = '${scriptsBasePathUrl}'; ${importScripts}`], {
        type: 'application/javascript',
      })
    );
    super(objectURL, options);
    URL.revokeObjectURL(objectURL);
  }
}
