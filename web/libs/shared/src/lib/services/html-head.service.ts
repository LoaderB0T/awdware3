import { DOCUMENT, Injectable, inject } from '@angular/core';

export type HtmlHeadElement =
  | { type: 'link'; rel: string; href: string }
  | { type: 'script'; src: string; data?: Record<string, string | undefined> };

/** Adds a <link> or <script> to <head>, once per URL. */
@Injectable({ providedIn: 'root' })
export class HtmlHeadService {
  private readonly _document = inject(DOCUMENT);
  private readonly _added = new Set<string>();

  public addElement(element: HtmlHeadElement) {
    const url = element.type === 'link' ? element.href : element.src;
    if (this._added.has(url)) {
      return;
    }
    this._added.add(url);
    const el = this._document.createElement(element.type);
    if (element.type === 'link') {
      el.setAttribute('rel', element.rel);
      el.setAttribute('href', element.href);
    } else {
      el.setAttribute('src', element.src);
      for (const [key, value] of Object.entries(element.data ?? {})) {
        el.setAttribute(`data-${key}`, value ?? '');
      }
    }
    this._document.head.appendChild(el);
  }
}
