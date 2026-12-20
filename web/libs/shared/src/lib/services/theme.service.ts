import { isPlatformServer } from '@angular/common';
import { computed, DOCUMENT, inject, Injectable, PLATFORM_ID, Provider } from '@angular/core';

import {
  COLOR_SCHEME_STORAGE,
  ColorScheme,
  ColorSchemeService,
  ColorSchemeStorage,
} from '@awdlab/jig/api/ng';

import { StorageService } from './storage.service';

type ThemeName = 'dark' | 'light';

/** jig's color scheme, kept in the `theme` cookie the site always used (dark by default). */
export function provideAwdColorSchemeStorage(): Provider {
  return {
    provide: COLOR_SCHEME_STORAGE,
    useFactory: (): ColorSchemeStorage => {
      const cookie = inject(StorageService).init<ColorScheme>('theme', 'dark');
      return {
        get: () => cookie.value,
        set: value => (cookie.value = value),
      };
    },
  };
}

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly _scheme = inject(ColorSchemeService);
  private readonly _document = inject(DOCUMENT);
  private readonly _isServer = isPlatformServer(inject(PLATFORM_ID));
  private readonly _cookie = inject(StorageService).init<ThemeName>('theme', 'dark');

  public readonly themeName = computed<ThemeName>(() =>
    this._isServer ? (this._cookie.value ?? 'dark') : this._scheme.resolved()
  );
  public readonly isLightTheme = computed(() => this.themeName() === 'light');

  public init() {
    // ponytail: jig's ColorSchemeService only sets the `dark` class in the browser, so the server
    // render sets it from the cookie. Drop this once jig applies it during SSR itself.
    if (this._isServer && this.themeName() === 'dark') {
      this._document.documentElement.classList.add('dark');
    }
  }

  public changeTheme(themeName: ThemeName) {
    this._scheme.set(themeName);
  }
}
