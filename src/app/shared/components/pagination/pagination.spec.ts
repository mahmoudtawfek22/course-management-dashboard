import { TestBed } from '@angular/core/testing';

import { Pagination } from './pagination';

describe('Pagination', () => {
  async function render(page: number, pageSize: number, total: number) {
    const fixture = TestBed.createComponent(Pagination);
    fixture.componentRef.setInput('page', page);
    fixture.componentRef.setInput('pageSize', pageSize);
    fixture.componentRef.setInput('total', total);
    await fixture.whenStable();
    return fixture;
  }

  it('shows the visible range and total', async () => {
    const fixture = await render(1, 8, 20);
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('1');
    expect(text).toContain('8');
    expect(text).toContain('20');
  });

  it('disables the previous button on the first page', async () => {
    const fixture = await render(1, 8, 20);
    const prev = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>(
      '[aria-label="Previous page"]',
    );
    expect(prev?.disabled).toBe(true);
  });

  it('emits the next page when clicking next', async () => {
    const fixture = await render(1, 8, 20);
    const emitted: number[] = [];
    fixture.componentInstance.pageChange.subscribe((p) => emitted.push(p));

    const next = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>(
      '[aria-label="Next page"]',
    );
    next?.click();
    await fixture.whenStable();

    expect(emitted).toEqual([2]);
  });
});
