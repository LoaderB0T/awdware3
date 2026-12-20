import { CommonModule } from '@angular/common';
import { inject, NgModule } from '@angular/core';
import { Router, RouterModule, Routes } from '@angular/router';
import tablerTimelineEvent from '@iconify/icons-tabler/timeline-event.js';
import tablerTimeline from '@iconify/icons-tabler/timeline.js';

import { IsProdService, MenuItem, MenuService } from '@awdlab/shared';

export const timelineRoutes: Routes = [
  {
    path: 'timeline',
    loadChildren: () => import('./timeline.module').then(m => m.TimelineModule),
    data: { activePage: 'timeline' },
  },
];

@NgModule({
  declarations: [],
  imports: [CommonModule, RouterModule],
})
export class TimelineLazyModule {
  constructor() {
    const router = inject(Router);
    const menuItems: MenuItem[] = [
      {
        id: 'timeline',
        icon: tablerTimeline,
        iconActive: tablerTimelineEvent,
        title: 'Timeline',
        action: () => {
          router.navigate(['timeline'], { preserveFragment: true });
        },
        order: 5,
      },
    ];
    if (!inject(IsProdService).isProd) {
      inject(MenuService).addMenuItems(...menuItems);
    }
  }
}
