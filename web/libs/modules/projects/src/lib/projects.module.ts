import { inject, NgModule } from '@angular/core';
import { provideRouter } from '@angular/router';

import { devicons, font_montserrat } from '@awdlab/externals';
import { HtmlHeadService } from '@awdlab/shared';

import { routes } from './routes';

@NgModule({
  providers: [provideRouter(routes)],
})
export class ProjectsModule {
  constructor() {
    const htmlHeadService = inject(HtmlHeadService);
    htmlHeadService.addElement(font_montserrat);
    htmlHeadService.addElement(devicons);
  }
}
