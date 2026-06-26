import { CurrencyPipe, DatePipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';

import { ConfirmDialogService } from '../../../../core/services/confirm-dialog.service';
import { ToastService } from '../../../../core/services/toast.service';
import {
  DataTable,
  SortState,
  TableColumn,
} from '../../../../shared/components/data-table/data-table';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { ErrorState } from '../../../../shared/components/error-state/error-state';
import { LoadingSkeleton } from '../../../../shared/components/loading-skeleton/loading-skeleton';
import { Pagination } from '../../../../shared/components/pagination/pagination';
import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';
import { CourseCard } from '../../components/course-card/course-card';
import { CourseFilters } from '../../components/course-filters/course-filters';
import {
  Course,
  CourseQuery,
  DEFAULT_QUERY,
  SortableField,
  StatusFilter,
} from '../../models/course.model';
import { CourseService } from '../../services/course.service';

function compareCourses(a: Course, b: Course, key: SortableField): number {
  const left = a[key];
  const right = b[key];
  if (typeof left === 'number' && typeof right === 'number') {
    return left - right;
  }
  return String(left).localeCompare(String(right));
}

@Component({
  selector: 'app-course-list',
  imports: [
    RouterLink,
    CurrencyPipe,
    DatePipe,
    CourseFilters,
    DataTable,
    CourseCard,
    StatusBadge,
    Pagination,
    LoadingSkeleton,
    EmptyState,
    ErrorState,
  ],
  templateUrl: './course-list.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CourseListPage {
  private readonly courseService = inject(CourseService);
  private readonly confirmDialog = inject(ConfirmDialogService);
  private readonly toast = inject(ToastService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly loading = signal(true);
  protected readonly error = signal<string | null>(null);
  protected readonly query = signal<CourseQuery>({ ...DEFAULT_QUERY });

  protected readonly columns: TableColumn[] = [
    { key: 'courseName', header: 'Course', sortable: true },
    { key: 'instructorName', header: 'Instructor', sortable: true },
    { key: 'category', header: 'Category', sortable: true },
    { key: 'duration', header: 'Duration', sortable: true, align: 'right' },
    { key: 'price', header: 'Price', sortable: true, align: 'right' },
    { key: 'status', header: 'Status', sortable: true },
    { key: 'createdDate', header: 'Created', sortable: true },
    { key: 'actions', header: 'Actions', align: 'right' },
  ];

  protected readonly trackById = (row: unknown): string => (row as Course).id;

  private readonly allCourses = this.courseService.courses;

  protected readonly filtered = computed(() => {
    const { search, status } = this.query();
    const term = search.trim().toLowerCase();
    return this.allCourses().filter((course) => {
      const matchesSearch =
        !term ||
        course.courseName.toLowerCase().includes(term) ||
        course.instructorName.toLowerCase().includes(term);
      const matchesStatus = status === 'All' || course.status === status;
      return matchesSearch && matchesStatus;
    });
  });

  protected readonly sorted = computed(() => {
    const { sortBy, sortDir } = this.query();
    const direction = sortDir === 'asc' ? 1 : -1;
    return [...this.filtered()].sort((a, b) => compareCourses(a, b, sortBy) * direction);
  });

  protected readonly total = computed(() => this.sorted().length);
  protected readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.total() / this.query().pageSize)),
  );

  protected readonly currentPage = computed(() => Math.min(this.query().page, this.totalPages()));

  protected readonly paged = computed(() => {
    const { pageSize } = this.query();
    const start = (this.currentPage() - 1) * pageSize;
    return this.sorted().slice(start, start + pageSize);
  });

  protected readonly hasCourses = computed(() => this.allCourses().length > 0);
  protected readonly hasResults = computed(() => this.total() > 0);

  constructor() {
    this.load();
  }

  protected load(): void {
    this.loading.set(true);
    this.error.set(null);
    this.courseService
      .list()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => this.loading.set(false),
        error: (err: Error) => {
          this.error.set(err.message || 'Failed to load courses.');
          this.loading.set(false);
        },
      });
  }

  protected onSearch(search: string): void {
    this.query.update((q) => ({ ...q, search, page: 1 }));
  }

  protected onStatus(status: StatusFilter): void {
    this.query.update((q) => ({ ...q, status, page: 1 }));
  }

  protected onSort({ sortBy, sortDir }: SortState): void {
    this.query.update((q) => ({ ...q, sortBy: sortBy as SortableField, sortDir, page: 1 }));
  }

  protected onPage(page: number): void {
    this.query.update((q) => ({ ...q, page }));
  }

  protected clearFilters(): void {
    this.query.set({ ...DEFAULT_QUERY });
  }

  protected async onDelete(course: Course): Promise<void> {
    const confirmed = await this.confirmDialog.confirm({
      title: 'Delete course',
      message: `Are you sure you want to delete “${course.courseName}”? This action cannot be undone.`,
      confirmText: 'Delete',
      cancelText: 'Cancel',
      tone: 'danger',
    });
    if (!confirmed) {
      return;
    }
    this.courseService
      .remove(course.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => this.toast.success(`“${course.courseName}” was deleted.`),
        error: () => this.toast.error('Could not delete the course. Please try again.'),
      });
  }
}
