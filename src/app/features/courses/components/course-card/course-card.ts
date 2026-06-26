import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';
import { Course } from '../../models/course.model';

@Component({
  selector: 'app-course-card',
  imports: [RouterLink, CurrencyPipe, StatusBadge],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div class="flex items-start justify-between gap-3">
        <div class="min-w-0">
          <a
            [routerLink]="['/courses', course().id]"
            class="block truncate font-semibold text-slate-800 hover:text-brand-600"
          >
            {{ course().courseName }}
          </a>
          <p class="mt-0.5 text-sm text-slate-500">{{ course().instructorName }}</p>
        </div>
        <app-status-badge [status]="course().status" />
      </div>

      <dl class="mt-3 grid grid-cols-3 gap-2 text-sm">
        <div>
          <dt class="text-xs text-slate-400">Category</dt>
          <dd class="text-slate-700">{{ course().category }}</dd>
        </div>
        <div>
          <dt class="text-xs text-slate-400">Duration</dt>
          <dd class="text-slate-700">{{ course().duration }} hrs</dd>
        </div>
        <div>
          <dt class="text-xs text-slate-400">Price</dt>
          <dd class="font-medium text-slate-700">
            {{ course().price | currency: 'USD' : 'symbol' : '1.0-0' }}
          </dd>
        </div>
      </dl>

      <div class="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3">
        <a
          [routerLink]="['/courses', course().id]"
          class="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-center text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          View
        </a>
        <a
          [routerLink]="['/courses', course().id, 'edit']"
          class="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-center text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          Edit
        </a>
        <button
          type="button"
          (click)="delete.emit(course())"
          class="flex-1 rounded-lg border border-red-200 px-3 py-1.5 text-center text-sm font-medium text-red-600 transition hover:bg-red-50"
        >
          Delete
        </button>
      </div>
    </article>
  `,
})
export class CourseCard {
  readonly course = input.required<Course>();
  readonly delete = output<Course>();
}
