import { inject, NgModule } from '@angular/core';
import { provideRouter } from '@angular/router';

import { AnalyticsService } from '@awdlab/analytics';
import { analytics, analyticsReplay, font_montserrat } from '@awdlab/externals';
import { HtmlHeadService } from '@awdlab/shared';

import { routes } from './routes';

@NgModule({
  providers: [provideRouter(routes)],
})
export class HomeModule {
  constructor() {
    const htmlHeadService = inject(HtmlHeadService);
    htmlHeadService.addElement(font_montserrat);
    if (!inject(AnalyticsService).disableAnalytics) {
      htmlHeadService.addElement(analytics);
      htmlHeadService.addElement(analyticsReplay);
    }
  }
}
