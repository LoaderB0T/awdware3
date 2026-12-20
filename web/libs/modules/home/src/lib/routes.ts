import { Routes } from '@angular/router';

import { AboutComponent } from './about/about.component';
import { HomeComponent } from './home/home.component';
import { SkillsComponent } from './skills/skills.component';

export const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        pathMatch: 'full',
        component: HomeComponent,
        data: {
          activePage: 'home',
        },
      },
      {
        path: 'about',
        component: AboutComponent,
        data: {
          activePage: 'about',
        },
      },
      {
        path: 'skills',
        component: SkillsComponent,
        data: {
          activePage: 'skills',
        },
      },
    ],
  },
];
