import { ChangeDetectionStrategy, Component, HostListener, inject } from '@angular/core';

import { ConfirmDialogService } from '../../../core/services/confirm-dialog.service';

@Component({
  selector: 'app-confirm-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (request(); as req) {
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          class="dialog-backdrop absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
          (click)="cancel()"
        ></div>

        <div
          role="alertdialog"
          aria-modal="true"
          [attr.aria-label]="req.title"
          class="dialog-panel relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
        >
          <div class="flex items-start gap-4">
            <div
              class="flex size-11 shrink-0 items-center justify-center rounded-full"
              [class]="
                req.tone === 'danger' ? 'bg-red-100 text-red-600' : 'bg-brand-100 text-brand-600'
              "
            >
              <svg
                class="size-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.8"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
                />
              </svg>
            </div>
            <div class="flex-1 pt-0.5">
              <h2 class="text-lg font-semibold text-slate-900">{{ req.title }}</h2>
              <p class="mt-1 text-sm text-slate-500">{{ req.message }}</p>
            </div>
          </div>

          <div class="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              (click)="cancel()"
              class="inline-flex justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2"
            >
              {{ req.cancelText }}
            </button>
            <button
              type="button"
              autofocus
              (click)="confirm()"
              class="inline-flex justify-center rounded-lg px-4 py-2 text-sm font-medium text-white transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
              [class]="
                req.tone === 'danger'
                  ? 'bg-red-600 hover:bg-red-700 focus-visible:ring-red-500'
                  : 'bg-brand-600 hover:bg-brand-700 focus-visible:ring-brand-500'
              "
            >
              {{ req.confirmText }}
            </button>
          </div>
        </div>
      </div>
    }
  `,
})
export class ConfirmDialog {
  private readonly dialog = inject(ConfirmDialogService);

  protected readonly request = this.dialog.request;

  protected confirm(): void {
    this.dialog.respond(true);
  }

  protected cancel(): void {
    this.dialog.respond(false);
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    if (this.request()) {
      this.cancel();
    }
  }
}
