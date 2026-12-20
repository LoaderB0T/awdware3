import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { Router, Routes } from '@angular/router';
import tablerHomeHeart from '@iconify/icons-tabler/home-heart.js';
import tablerHome from '@iconify/icons-tabler/home.js';
import tablerListCheck from '@iconify/icons-tabler/list-check.js';
import tablerList from '@iconify/icons-tabler/list.js';
import tablerUser from '@iconify/icons-tabler/user.js';
import { RouterEntryService } from 'ng-dynamic-mf';

import { PreloadService, MenuIcon, MenuItem, MenuService, randomInt } from '@awdlab/shared';

import { contacts } from './about/contacts';
import { knowledge } from './skills/knowledge';
import { skills } from './skills/skills';
import { userIcons } from './user-icons';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home.module').then(m => m.HomeModule),
    data: { activePage: 'home' },
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: '/home',
  },
];

@NgModule({
  declarations: [],
  imports: [CommonModule],
})
export class HomeLazyModule {
  private _currentUserIcon?: MenuIcon;

  constructor(
    routerEntryService: RouterEntryService,
    menuService: MenuService,
    router: Router,
    preloadService: PreloadService
  ) {
    routerEntryService.registerRoutes(routes);
    preloadService.addImages(contacts.map(c => `assets/home/img/logo_${c.image}.svg`));
    preloadService.addImages(
      skills.map(
        s => `assets/home/img/${s.imageFilename ? s.imageFilename : `logo_${s.image}.svg`}`
      )
    );
    preloadService.addImages(knowledge.map(s => `assets/home/img/logo_${s.image}.svg`));
    preloadService.addImages([`assets/home/img/me.jpg`]);

    const menuItems: MenuItem[] = [
      {
        id: 'home',
        icon: tablerHome,
        iconActive: tablerHomeHeart,
        title: 'Home',
        action: () => router.navigate(['home'], { preserveFragment: true }),
        order: 1,
      },
      {
        id: 'about',
        icon: tablerUser,
        title: 'About',
        action: () => {
          router.navigate(['home/about'], { preserveFragment: true });
          menuService.editMenuItem('about', { icon: this.randomuserIcon() });
        },
        order: 2,
      },
      {
        id: 'skills',
        icon: tablerList,
        iconActive: tablerListCheck,
        title: 'Skills',
        action: () => router.navigate(['home/skills'], { preserveFragment: true }),
        order: 3,
      },
    ];
    menuService.addMenuItems(...menuItems);
  }

  private randomuserIcon(): MenuIcon {
    const others = userIcons.filter(icon => icon !== this._currentUserIcon);
    this._currentUserIcon = others[randomInt(0, others.length - 1)];
    return this._currentUserIcon;
  }
}
