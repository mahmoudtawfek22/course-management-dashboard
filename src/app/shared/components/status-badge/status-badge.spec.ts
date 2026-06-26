import { TestBed } from '@angular/core/testing';

import { StatusBadge } from './status-badge';

describe('StatusBadge', () => {
  async function render(status: string) {
    const fixture = TestBed.createComponent(StatusBadge);
    fixture.componentRef.setInput('status', status);
    await fixture.whenStable();
    return fixture;
  }

  it('renders the status text', async () => {
    const fixture = await render('Active');
    expect((fixture.nativeElement as HTMLElement).textContent?.trim()).toContain('Active');
  });

  it('applies the success palette for Active', async () => {
    const fixture = await render('Active');
    const badge = (fixture.nativeElement as HTMLElement).querySelector('span');
    expect(badge?.className).toContain('emerald');
  });

  it('applies a neutral palette for an unknown status', async () => {
    const fixture = await render('Whatever');
    const badge = (fixture.nativeElement as HTMLElement).querySelector('span');
    expect(badge?.className).toContain('slate');
  });
});
