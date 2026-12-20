import { environment, HtmlHeadElement } from '@awdlab/shared';

export const font_montserrat: HtmlHeadElement = {
  type: 'link',
  rel: 'stylesheet',
  href: 'https://fonts.googleapis.com/css?family=Montserrat:400,700',
};

export const devicons: HtmlHeadElement = {
  type: 'link',
  rel: 'stylesheet',
  href: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.15.1/devicon.min.css',
};

export const analytics: HtmlHeadElement = {
  type: 'script',
  data: {
    'website-id': environment['analyticsId'],
    performance: 'true',
  },
  src: `https://analytics.${environment['appUrl']}/script.js`,
};

export const analyticsReplay: HtmlHeadElement = {
  type: 'script',
  data: {
    'website-id': environment['analyticsId'],
    'sample-rate': '1',
    'mask-level': 'moderate',
    'max-duration': '300000',
  },
  src: `https://analytics.${environment['appUrl']}/recorder.js`,
};
