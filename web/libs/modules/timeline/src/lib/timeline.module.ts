import { CommonModule } from '@angular/common';
import { NgModule, inject } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { devicons, font_montserrat } from '@awdlab/externals';
import { HtmlHeadService } from '@awdlab/shared';

import { TimelineBaseComponent } from './timeline-base/timeline-base.component';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        component: TimelineBaseComponent,
        data: {
          activePage: 'timeline',
        },
      },
    ],
  },
];

@NgModule({
  imports: [CommonModule, RouterModule.forChild(routes), TimelineBaseComponent],
})
export class TimelineModule {
  constructor() {
    const htmlHeadService = inject(HtmlHeadService);
    htmlHeadService.addElement(font_montserrat);
    htmlHeadService.addElement(devicons);
  }
}
