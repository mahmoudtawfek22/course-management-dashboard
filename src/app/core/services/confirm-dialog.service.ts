import { Injectable, signal } from '@angular/core';

export interface ConfirmOptions {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  tone?: 'danger' | 'primary';
}

@Injectable({ providedIn: 'root' })
export class ConfirmDialogService {
  private readonly _request = signal<Required<ConfirmOptions> | null>(null);
  readonly request = this._request.asReadonly();

  private resolver: ((confirmed: boolean) => void) | null = null;

  confirm(options: ConfirmOptions): Promise<boolean> {
    this._request.set({
      confirmText: 'Confirm',
      cancelText: 'Cancel',
      tone: 'primary',
      ...options,
    });
    return new Promise<boolean>((resolve) => {
      this.resolver = resolve;
    });
  }

  respond(confirmed: boolean): void {
    this._request.set(null);
    this.resolver?.(confirmed);
    this.resolver = null;
  }
}
