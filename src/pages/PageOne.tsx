import React from 'react';
import { css } from '@emotion/css';
import { GrafanaTheme2 } from '@grafana/data';
import { LinkButton, useStyles2 } from '@grafana/ui';
import { prefixRoute } from '../utils/utils.routing';
import { ROUTES } from '../constants';
import { testIds } from '../components/testIds';
import { PluginPage } from '@grafana/runtime';

import { CorsWorker as Worker } from '../utils/CorsWorker';

const myWorker = new Worker(new URL('../workers/chunked.worker', import.meta.url));

function PageOne() {
  const s = useStyles2(getStyles);
  console.log('myWorker', myWorker);

  myWorker.postMessage([10, 100]);

  myWorker.onmessage = (e) => {
    console.log('message received from worker', e);
  };

  return (
    <PluginPage>
      <div data-testid={testIds.pageOne.container}>
        This is page one. It include a chunked worker that is loaded async and cross-origin compatible.
        <div className={s.marginTop}>
          <LinkButton data-testid={testIds.pageOne.navigateToFour} href={prefixRoute(ROUTES.Four)}>
            Full-width page example
          </LinkButton>
        </div>
      </div>
    </PluginPage>
  );
}

export default PageOne;

const getStyles = (theme: GrafanaTheme2) => ({
  marginTop: css`
    margin-top: ${theme.spacing(2)};
  `,
});
