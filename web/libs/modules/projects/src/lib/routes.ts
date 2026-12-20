import { Routes } from '@angular/router';

import { ProjectsBaseComponent } from './projects-base/projects-base.component';

export const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        component: ProjectsBaseComponent,
        data: {
          activePage: 'projects',
        },
      },
    ],
  },
];
