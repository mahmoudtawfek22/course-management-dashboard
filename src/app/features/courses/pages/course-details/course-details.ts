import { CurrencyPipe, DatePipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  inject,
  input,
  signal,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { ConfirmDialogService } from '../../../../core/services/confirm-dialog.service';
import { ToastService } from '../../../../core/services/toast.service';
import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';
import { Course } from '../../models/course.model';
import { CourseService } from '../../services/course.service';

@Component({
  selector: 'app-course-details',
  imports: [RouterLink, CurrencyPipe, DatePipe, StatusBadge],
  templateUrl: './course-details.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CourseDetailsPage implements OnInit {
  private readonly courseService = inject(CourseService);
  private readonly confirmDialog = inject(ConfirmDialogService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly id = input<string>();

  protected readonly course = signal<Course | null>(null);
  protected readonly loading = signal(true);
  protected readonly error = signal<string | null>(null);

  ngOnInit(): void {
    const id = this.id();
    if (!id) {
      this.error.set('No course was specified.');
      this.loading.set(false);
      return;
    }
    this.load(id);
  }

  protected load(id: string): void {
    this.loading.set(true);
    this.error.set(null);
    this.courseService
      .getById(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (course) => {
          this.course.set(course);
          this.loading.set(false);
        },
        error: (err: Error) => {
          this.error.set(err.message || 'Could not load this course.');
          this.loading.set(false);
        },
      });
  }

  protected async onDelete(): Promise<void> {
    const course = this.course();
    if (!course) {
      return;
    }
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
        next: () => {
          this.toast.success(`“${course.courseName}” was deleted.`);
          this.router.navigate(['/courses']);
        },
        error: () => this.toast.error('Could not delete the course. Please try again.'),
      });
  }
}
