import { DOCUMENT, Injectable, inject, signal } from '@angular/core';
import { toTranslationsSignal } from '@ngneers/signal-translate';
import { Subject } from 'rxjs';

import { I18n } from '@awdlab/jig/i18n';

import { StorageService } from './storage.service';

import type en from '../i18n/en.json';

export type Translations = typeof en;

const languages = {
  en: () => import('../i18n/en.json').then(m => m.default),
  de: () => import('../i18n/de.json').then(m => m.default as Translations),
};
export type LangId = keyof typeof languages;

@Injectable({
  providedIn: 'root',
})
export class TranslationService {
  private readonly _storage = inject(StorageService).init<LangId>('language', 'en');
  private readonly _document = inject(DOCUMENT);
  private readonly _jigI18n = inject(I18n, { optional: true });
  private readonly _translations = signal<Translations | undefined>(undefined);
  private readonly _languageChanged = new Subject<LangId>();

  /** Typed translations: `translations.about_title()`, or `translations.about_overview({ age })` to interpolate. */
  public readonly translations = toTranslationsSignal(this._translations, '_');
  public readonly currentLang = signal<LangId>('en');
  public readonly languageChanged$ = this._languageChanged.asObservable();

  /** Loads the stored language. Await it before the first render, so SSR and hydration see final text. */
  public init() {
    return this.load(this.langId);
  }

  public async setLanguage(langId: LangId) {
    await this.load(langId);
    this._languageChanged.next(langId);
  }

  public get langId(): LangId {
    const langId = this._storage.value;
    return langId && Object.hasOwn(languages, langId) ? langId : 'en';
  }

  private async load(langId: LangId) {
    this._translations.set(await languages[langId]());
    this._storage.value = langId;
    this._document.documentElement.lang = langId;
    this._jigI18n?.setLanguage(langId);
    this.currentLang.set(langId);
  }
}
