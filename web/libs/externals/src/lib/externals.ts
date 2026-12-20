import { AddHtmlHeadElementType } from 'ng-dynamic-mf';
import { environment } from 'ng-dynamic-mf/environment';

export const analytics: AddHtmlHeadElementType = {
  type: 'script',
  data: {
    'website-id': environment['analyticsId'],
    performance: 'true',
  },
  src: `https://analytics.${environment['appUrl']}/script.js`,
};

export const analyticsReplay: AddHtmlHeadElementType = {
  type: 'script',
  data: {
    'website-id': environment['analyticsId'],
    'sample-rate': '1',
    'mask-level': 'moderate',
    'max-duration': '300000',
  },
  src: `https://analytics.${environment['appUrl']}/recorder.js`,
};
