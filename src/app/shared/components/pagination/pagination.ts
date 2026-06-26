import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

@Component({
  selector: 'app-pagination',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav
      class="flex flex-col items-center justify-between gap-3 border-t border-slate-100 px-4 py-3 sm:flex-row sm:px-6"
      aria-label="Pagination"
    >
      <p class="text-sm text-slate-500">
        Showing
        <span class="font-medium text-slate-700">{{ rangeStart() }}</span>
        –
        <span class="font-medium text-slate-700">{{ rangeEnd() }}</span>
        of
        <span class="font-medium text-slate-700">{{ total() }}</span>
      </p>

      <div class="flex items-center gap-1">
        <button
          type="button"
          class="inline-flex size-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 disabled:pointer-events-none disabled:opacity-40"
          [disabled]="page() <= 1"
          (click)="go(page() - 1)"
          aria-label="Previous page"
        >
          <svg
            class="size-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
          </svg>
        </button>

        @for (item of pages(); track $index) {
          @if (item === -1) {
            <span class="px-2 text-slate-400">…</span>
          } @else {
            <button
              type="button"
              class="inline-flex size-9 items-center justify-center rounded-lg text-sm font-medium transition"
              [class]="
                item === page() ? 'bg-brand-600 text-white' : 'text-slate-600 hover:bg-slate-100'
              "
              [attr.aria-current]="item === page() ? 'page' : null"
              (click)="go(item)"
            >
              {{ item }}
            </button>
          }
        }

        <button
          type="button"
          class="inline-flex size-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 disabled:pointer-events-none disabled:opacity-40"
          [disabled]="page() >= totalPages()"
          (click)="go(page() + 1)"
          aria-label="Next page"
        >
          <svg
            class="size-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>
    </nav>
  `,
})
export class Pagination {
  readonly page = input.required<number>();
  readonly pageSize = input.required<number>();
  readonly total = input.required<number>();

  readonly pageChange = output<number>();

  protected readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.total() / this.pageSize())),
  );

  protected readonly rangeStart = computed(() =>
    this.total() === 0 ? 0 : (this.page() - 1) * this.pageSize() + 1,
  );

  protected readonly rangeEnd = computed(() =>
    Math.min(this.page() * this.pageSize(), this.total()),
  );

  // -1 marks an ellipsis gap
  protected readonly pages = computed<number[]>(() => {
    const total = this.totalPages();
    const current = this.page();
    if (total <= 7) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }
    const result: number[] = [1];
    const start = Math.max(2, current - 1);
    const end = Math.min(total - 1, current + 1);
    if (start > 2) {
      result.push(-1);
    }
    for (let i = start; i <= end; i++) {
      result.push(i);
    }
    if (end < total - 1) {
      result.push(-1);
    }
    result.push(total);
    return result;
  });

  protected go(target: number): void {
    if (target >= 1 && target <= this.totalPages() && target !== this.page()) {
      this.pageChange.emit(target);
    }
  }
}
