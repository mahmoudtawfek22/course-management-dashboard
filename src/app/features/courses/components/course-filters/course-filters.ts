import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';

import { SortState } from '../../../../shared/components/data-table/data-table';
import {
  COURSE_STATUSES,
  SortDirection,
  SortableField,
  StatusFilter,
} from '../../models/course.model';

interface SortOption {
  label: string;
  value: string;
}

@Component({
  selector: 'app-course-filters',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div class="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
        <!-- Search -->
        <div class="relative flex-1 sm:max-w-xs">
          <span
            class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400"
          >
            <svg
              class="size-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.8"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
              />
            </svg>
          </span>
          <input
            #searchBox
            type="search"
            [value]="search()"
            (input)="onSearch(searchBox.value)"
            placeholder="Search by course or instructor…"
            aria-label="Search courses"
            class="w-full rounded-lg border border-slate-300 bg-white py-2 pl-10 pr-3 text-sm text-slate-700 shadow-sm transition placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
          />
        </div>

        <!-- Status filter -->
        <div>
          <label for="status-filter" class="sr-only">Filter by status</label>
          <select
            id="status-filter"
            [value]="status()"
            (change)="onStatus($any($event.target).value)"
            class="w-full rounded-lg border border-slate-300 bg-white py-2 pl-3 pr-8 text-sm text-slate-700 shadow-sm transition focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30 sm:w-auto"
          >
            <option value="All">All statuses</option>
            @for (option of statuses; track option) {
              <option [value]="option">{{ option }}</option>
            }
          </select>
        </div>

        <!-- Sort (mobile-friendly; desktop also has sortable headers) -->
        <div class="md:hidden">
          <label for="sort-select" class="sr-only">Sort courses</label>
          <select
            id="sort-select"
            [value]="sortValue()"
            (change)="onSort($any($event.target).value)"
            class="w-full rounded-lg border border-slate-300 bg-white py-2 pl-3 pr-8 text-sm text-slate-700 shadow-sm transition focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
          >
            @for (option of sortOptions; track option.value) {
              <option [value]="option.value">{{ option.label }}</option>
            }
          </select>
        </div>
      </div>

      <!-- Add course -->
      <a
        routerLink="/courses/new"
        class="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
      >
        <svg
          class="size-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        Add Course
      </a>
    </div>
  `,
})
export class CourseFilters {
  readonly search = input('');
  readonly status = input<StatusFilter>('All');
  readonly sortBy = input<SortableField>('createdDate');
  readonly sortDir = input<SortDirection>('desc');

  readonly searchChange = output<string>();
  readonly statusChange = output<StatusFilter>();
  readonly sortChange = output<SortState>();

  protected readonly statuses = COURSE_STATUSES;
  protected readonly sortOptions: SortOption[] = [
    { label: 'Newest first', value: 'createdDate:desc' },
    { label: 'Oldest first', value: 'createdDate:asc' },
    { label: 'Name (A–Z)', value: 'courseName:asc' },
    { label: 'Name (Z–A)', value: 'courseName:desc' },
    { label: 'Price (low–high)', value: 'price:asc' },
    { label: 'Price (high–low)', value: 'price:desc' },
  ];

  private readonly searchInput = new Subject<string>();

  constructor() {
    this.searchInput
      .pipe(debounceTime(300), distinctUntilChanged(), takeUntilDestroyed())
      .subscribe((value) => this.searchChange.emit(value));
  }

  protected sortValue(): string {
    return `${this.sortBy()}:${this.sortDir()}`;
  }

  protected onSearch(value: string): void {
    this.searchInput.next(value);
  }

  protected onStatus(value: string): void {
    this.statusChange.emit(value as StatusFilter);
  }

  protected onSort(value: string): void {
    const [sortBy, sortDir] = value.split(':');
    this.sortChange.emit({ sortBy, sortDir: sortDir as SortDirection });
  }
}
