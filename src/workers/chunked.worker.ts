// A simple worker used for testing loading across domains with support for
// js and wasm chunk loading.

import { sum, multiply } from '../utils/sum';
import init from '@bsull/augurs/prophet';

const wasmSupported = () => {
  const support = typeof WebAssembly === 'object' && WebAssembly.validate;
  return support;
};

const ctx = self;

if (wasmSupported()) {
  init().then(() => {
    console.log('WASM initialized');
  });
}

// Post data to parent thread
ctx.postMessage(`hello world from chunkedworkerland!`);
ctx.postMessage(`webpack_public_path: ${__webpack_public_path__}`);

// Respond to message from parent thread
ctx.addEventListener('message', (event) => console.warn(event));

ctx.onmessage = (e) => {
  console.log('WASM supported', wasmSupported());
  console.log('WASM initialized', init);
  console.warn('Message received from main script');
  console.warn('e.data', e.data);
  const sumResult = `Sum Result: ${sum(e.data[0], e.data[1])}`;
  const multiplyResult = `Multiply Result: ${multiply(e.data[0], e.data[1])}`;

  console.warn('Posting message back to main script');
  postMessage(sumResult);
  postMessage(multiplyResult);
};
