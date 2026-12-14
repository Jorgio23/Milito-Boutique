import { TestBed } from '@angular/core/testing';
import { STORE } from '../../config/store';
import { SiteFooter } from './site-footer';

describe('SiteFooter', () => {
  it('invites people to write on WhatsApp and lists the shop contacts', async () => {
    const fixture = TestBed.createComponent(SiteFooter);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const hrefs = Array.from(el.querySelectorAll<HTMLAnchorElement>('a')).map((a) => a.href);
    expect(hrefs.some((href) => href.startsWith(`https://wa.me/${STORE.whatsappNumber}`))).toBe(true);
    expect(hrefs).toContain(STORE.tiktokUrl);
    expect(el.textContent).toContain(STORE.whatsappDisplay);
    expect(el.textContent).toContain(STORE.tiktokHandle);
  });
});
