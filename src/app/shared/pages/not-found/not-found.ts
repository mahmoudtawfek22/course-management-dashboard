import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
      <p class="text-5xl font-bold text-brand-600">404</p>
      <h1 class="mt-4 text-xl font-semibold text-slate-900">Page not found</h1>
      <p class="mt-2 text-sm text-slate-500">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <a
        routerLink="/courses"
        class="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-700"
      >
        Go to courses
      </a>
    </section>
  `,
})
export class NotFoundPage {}
