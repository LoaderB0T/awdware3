import { NgModule } from '@angular/core';
import { provideRouter } from '@angular/router';
import { DynamicTranslationService } from 'ng-dynamic-mf/translate';

import { routes } from './routes';

@NgModule({
  providers: [provideRouter(routes)],
})
export class ProjectsModule {
  constructor(dynamicTranslationService: DynamicTranslationService) {
    dynamicTranslationService.registerTranslationSet('projects', {
      de: () => import('./i18n/de').then(m => m.de),
      en: () => import('./i18n/en').then(m => m.en),
    });
  }
}
