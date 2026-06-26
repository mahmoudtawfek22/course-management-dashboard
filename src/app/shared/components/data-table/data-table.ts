import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  contentChild,
  input,
  output,
} from '@angular/core';

export interface TableColumn {
  key: string;
  header: string;
  sortable?: boolean;
  align?: 'left' | 'right' | 'center';
}

export interface SortState {
  sortBy: string;
  sortDir: 'asc' | 'desc';
}

@Component({
  selector: 'app-data-table',
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-slate-200">
        <thead class="bg-slate-50">
          <tr>
            @for (col of columns(); track col.key) {
              <th scope="col" [class]="headerClass(col)">
                @if (col.sortable) {
                  <button
                    type="button"
                    (click)="toggleSort(col)"
                    class="group inline-flex items-center gap-1 transition hover:text-slate-700 focus:outline-none focus-visible:text-slate-700"
                  >
                    {{ col.header }}
                    <svg
                      class="size-3.5 transition-transform"
                      [class.text-brand-600]="sortBy() === col.key"
                      [class.text-slate-300]="sortBy() !== col.key"
                      [class.rotate-180]="sortBy() === col.key && sortDir() === 'desc'"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke-width="2.5"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="m4.5 15.75 7.5-7.5 7.5 7.5"
                      />
                    </svg>
                  </button>
                } @else {
                  {{ col.header }}
                }
              </th>
            }
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100 bg-white">
          @if (rowTemplate(); as template) {
            @for (row of rows(); track trackRow(row)) {
              <tr class="transition hover:bg-slate-50">
                <ng-container
                  [ngTemplateOutlet]="template"
                  [ngTemplateOutletContext]="{ $implicit: row }"
                />
              </tr>
            }
          }
        </tbody>
      </table>
    </div>
  `,
})
export class DataTable {
  readonly columns = input.required<TableColumn[]>();
  readonly rows = input.required<readonly unknown[]>();
  readonly sortBy = input<string | null>(null);
  readonly sortDir = input<'asc' | 'desc'>('asc');
  readonly trackBy = input<(row: unknown) => unknown>((row) => row);

  readonly sortChange = output<SortState>();

  protected readonly rowTemplate = contentChild<TemplateRef<unknown>>('row');

  protected trackRow = (row: unknown): unknown => this.trackBy()(row);

  protected toggleSort(col: TableColumn): void {
    if (!col.sortable) {
      return;
    }
    const sortDir = this.sortBy() === col.key && this.sortDir() === 'asc' ? 'desc' : 'asc';
    this.sortChange.emit({ sortBy: col.key, sortDir });
  }

  protected headerClass(col: TableColumn): string {
    const align =
      col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left';
    return `px-6 py-3.5 text-xs font-semibold uppercase tracking-wide text-slate-500 ${align}`;
  }
}
