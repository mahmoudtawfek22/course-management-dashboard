import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-loading-skeleton',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="hidden md:block" aria-hidden="true">
      @for (row of placeholders(); track $index) {
        <div class="flex items-center gap-4 border-b border-slate-100 px-6 py-4">
          <div class="h-4 flex-1 animate-pulse rounded bg-slate-200"></div>
          <div class="h-4 w-32 animate-pulse rounded bg-slate-200"></div>
          <div class="h-4 w-24 animate-pulse rounded bg-slate-200"></div>
          <div class="h-4 w-16 animate-pulse rounded bg-slate-200"></div>
          <div class="h-6 w-20 animate-pulse rounded-full bg-slate-200"></div>
          <div class="h-4 w-20 animate-pulse rounded bg-slate-200"></div>
        </div>
      }
    </div>

    <div class="space-y-3 p-4 md:hidden" aria-hidden="true">
      @for (row of placeholders(); track $index) {
        <div class="rounded-xl border border-slate-100 p-4">
          <div class="mb-3 h-5 w-2/3 animate-pulse rounded bg-slate-200"></div>
          <div class="mb-2 h-4 w-1/2 animate-pulse rounded bg-slate-200"></div>
          <div class="h-4 w-1/3 animate-pulse rounded bg-slate-200"></div>
        </div>
      }
    </div>

    <span class="sr-only">Loading…</span>
  `,
})
export class LoadingSkeleton {
  readonly rows = input(6);

  protected placeholders(): number[] {
    return Array.from({ length: this.rows() });
  }
}
