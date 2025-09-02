import React from 'react';
import { testIds } from '../components/testIds';
import { PluginPage } from '@grafana/runtime';

// import Worker from '../workers/inline.worker';

// @ts-ignore
// const myWorker = new Worker();

function PageTwo() {
  // myWorker.postMessage([10, 100]);

  // myWorker.onmessage = (e: MessageEvent) => {
  //   console.warn('Message received from worker');
  //   console.warn(e.data);
  // };

  return (
    <PluginPage>
      <div data-testid={testIds.pageTwo.container}>
        <p>This is page two. It contains an inlined worker that is cross-origin compatible.</p>
      </div>
    </PluginPage>
  );
}

export default PageTwo;
