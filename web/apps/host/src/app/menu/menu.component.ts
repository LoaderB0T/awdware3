import {
  Component,
  effect,
  inject,
  signal,
  DOCUMENT,
  ChangeDetectionStrategy,
} from '@angular/core';
import tablerBulb from '@iconify/icons-tabler/bulb.js';
import tablerLanguage from '@iconify/icons-tabler/language.js';
import tablerMenu from '@iconify/icons-tabler/menu-2.js';

import { AnalyticsService } from '@awdlab/analytics';
import { JigIcon } from '@awdlab/jig/icon';
import { MenuItem, MenuService, ThemeService, TranslationService } from '@awdlab/shared';

@Component({
  standalone: true,
  selector: 'awd-menu',
  imports: [JigIcon],
  templateUrl: 'menu.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['menu.component.scss'],
})
export class MenuComponent {
  private readonly _menuService = inject(MenuService);
  private readonly _translationService = inject(TranslationService);
  private readonly _themeService = inject(ThemeService);
  private readonly _analyticsService = inject(AnalyticsService);
  private readonly _document = inject(DOCUMENT);
  private readonly _window = this._document.defaultView;

  protected readonly iconLanguage = tablerLanguage;
  protected readonly iconTheme = tablerBulb;
  protected readonly iconMenu = tablerMenu;

  public readonly menuItems = this._menuService.menuItems;
  public readonly menuOpen = this._menuService.menuOpen;
  public activeMenuItemY = signal(-100);
  public activeMenuItemId = signal('');

  constructor() {
    effect(() => {
      const activeItem = this._menuService.activeMenuItem();
      const el = this._document.getElementById(`menu-item-${activeItem}`);
      if (el) {
        this.activeMenuItemY.set(el.offsetTop); // 16px is the additional height of the line
        this.activeMenuItemId.set(activeItem);
      }
    });
  }

  public clickedItem(event: MouseEvent | null, menuItem: MenuItem) {
    this._analyticsService.analytics.track(`menu.itemClicked.${menuItem.id}`, {
      from: this._window?.location.pathname ?? '',
    });
    // The icon, not the svg path inside it: projects bounces the clicked element.
    const target = event?.target as Element | undefined;
    menuItem.action((target?.closest('jig-icon') ?? target ?? null) as HTMLElement | null);
    if (this._menuService.menuOpen()) {
      this.closeMenu();
    }
  }

  public openMenu() {
    this._menuService.menuOpen.set(true);
  }

  public closeMenu() {
    this._menuService.menuOpen.set(false);
  }

  // @todo change to interactive ui
  public switchLanguage() {
    const lid = this._translationService.langId;
    this._translationService.setLanguage(lid === 'en' ? 'de' : 'en');
    this._analyticsService.analytics.track('menu.switchLanguage', {
      from: lid,
      to: this._translationService.langId,
    });
  }

  public switchTheme() {
    const theme = this._themeService.themeName();
    this._themeService.changeTheme(theme === 'light' ? 'dark' : 'light');
    this._analyticsService.analytics.track('menu.switchTheme', {
      from: theme,
      to: this._themeService.themeName(),
    });
  }
}
