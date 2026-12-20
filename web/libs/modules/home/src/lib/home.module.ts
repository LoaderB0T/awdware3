import { inject, NgModule } from '@angular/core';
import { provideRouter } from '@angular/router';
import { HtmlHeadService } from 'ng-dynamic-mf';
import { DynamicTranslationService } from 'ng-dynamic-mf/translate';

import { AnalyticsService } from '@awdlab/analytics';
import { analytics, analyticsReplay } from '@awdlab/externals';

import { routes } from './routes';

@NgModule({
  imports: [],
  providers: [provideRouter(routes)],
})
export class HomeModule {
  constructor(
    htmlHeadService: HtmlHeadService,
    dynamicTranslationService: DynamicTranslationService
  ) {
    if (!inject(AnalyticsService).disableAnalytics) {
      htmlHeadService.addElement(analytics);
      htmlHeadService.addElement(analyticsReplay);
    }
    dynamicTranslationService.registerTranslationSet('home', {
      de: () => import('./i18n/de').then(m => m.de),
      en: () => import('./i18n/en').then(m => m.en),
    });
  }
}
