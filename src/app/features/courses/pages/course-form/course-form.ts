import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { ToastService } from '../../../../core/services/toast.service';
import { ConfirmDialogService } from '../../../../core/services/confirm-dialog.service';
import { CanComponentDeactivate } from '../../../../core/guards/unsaved-changes.guard';
import { ControlErrors } from '../../../../shared/components/control-errors/control-errors';
import { greaterThan } from '../../../../shared/validators/app-validators';
import {
  COURSE_CATEGORIES,
  COURSE_STATUSES,
  CourseInput,
  CourseStatus,
} from '../../models/course.model';
import { CourseService } from '../../services/course.service';

@Component({
  selector: 'app-course-form',
  imports: [ReactiveFormsModule, RouterLink, ControlErrors],
  templateUrl: './course-form.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CourseFormPage implements OnInit, CanComponentDeactivate {
  private readonly fb = inject(FormBuilder);
  private readonly courseService = inject(CourseService);
  private readonly toast = inject(ToastService);
  private readonly confirmDialog = inject(ConfirmDialogService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly id = input<string>();

  protected readonly isEdit = computed(() => !!this.id());
  protected readonly loading = signal(false);
  protected readonly saving = signal(false);
  protected readonly notFound = signal(false);
  protected readonly submitted = signal(false);

  protected readonly categories = COURSE_CATEGORIES;
  protected readonly statuses = COURSE_STATUSES;
  protected readonly maxDescription = 500;

  private saved = false;

  protected readonly form = this.fb.group({
    courseName: ['', [Validators.required, Validators.minLength(3)]],
    instructorName: ['', [Validators.required]],
    category: ['', [Validators.required]],
    duration: [null as number | null, [Validators.required, greaterThan(0)]],
    price: [null as number | null, [Validators.required, Validators.min(0)]],
    status: ['' as '' | CourseStatus, [Validators.required]],
    description: ['', [Validators.maxLength(this.maxDescription)]],
  });

  ngOnInit(): void {
    const id = this.id();
    if (id) {
      this.loadCourse(id);
    }
  }

  private loadCourse(id: string): void {
    this.loading.set(true);
    this.courseService
      .getById(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (course) => {
          this.form.patchValue({
            courseName: course.courseName,
            instructorName: course.instructorName,
            category: course.category,
            duration: course.duration,
            price: course.price,
            status: course.status,
            description: course.description ?? '',
          });
          this.form.markAsPristine();
          this.loading.set(false);
        },
        error: () => {
          this.notFound.set(true);
          this.loading.set(false);
        },
      });
  }

  protected submit(): void {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const payload: CourseInput = {
      courseName: raw.courseName!.trim(),
      instructorName: raw.instructorName!.trim(),
      category: raw.category!,
      duration: Number(raw.duration),
      price: Number(raw.price),
      status: raw.status as CourseStatus,
      description: raw.description?.trim() || undefined,
    };

    this.saving.set(true);
    const id = this.id();
    const request = id
      ? this.courseService.update(id, payload)
      : this.courseService.create(payload);

    request.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (course) => {
        this.saved = true;
        this.toast.success(id ? 'Course updated successfully.' : 'Course created successfully.');
        this.router.navigate(['/courses', course.id]);
      },
      error: () => {
        this.saving.set(false);
        this.toast.error('Could not save the course. Please try again.');
      },
    });
  }

  protected showError(name: string): boolean {
    const control = this.form.get(name);
    return !!control && control.invalid && (control.touched || control.dirty || this.submitted());
  }

  canDeactivate(): boolean | Promise<boolean> {
    if (this.saved || !this.form.dirty) {
      return true;
    }
    return this.confirmDialog.confirm({
      title: 'Discard changes?',
      message: 'You have unsaved changes that will be lost. Do you want to leave this page?',
      confirmText: 'Discard',
      cancelText: 'Keep editing',
      tone: 'danger',
    });
  }
}
