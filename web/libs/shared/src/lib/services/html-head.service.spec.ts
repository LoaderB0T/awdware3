import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { HtmlHeadService } from './html-head.service';

describe('HtmlHeadService', () => {
  it('adds each link and script to <head> once, with data attributes', () => {
    const service = TestBed.inject(HtmlHeadService);
    const head = TestBed.inject(DOCUMENT).head;

    service.addElement({ type: 'link', rel: 'stylesheet', href: 'https://x.test/a.css' });
    service.addElement({ type: 'link', rel: 'stylesheet', href: 'https://x.test/a.css' });
    service.addElement({ type: 'script', src: 'https://x.test/a.js', data: { 'website-id': '42' } });

    expect(head.querySelectorAll('link[href="https://x.test/a.css"]')).toHaveLength(1);
    const script = head.querySelector('script[src="https://x.test/a.js"]');
    expect(script?.getAttribute('data-website-id')).toBe('42');
  });
});
