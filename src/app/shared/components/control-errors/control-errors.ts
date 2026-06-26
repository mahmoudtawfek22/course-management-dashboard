import { Component, Input } from '@angular/core';
import { AbstractControl } from '@angular/forms';

@Component({
  selector: 'app-control-errors',
  template: `
    @if (visible) {
      <p class="mt-1.5 text-sm text-red-600">{{ text }}</p>
    }
  `,
})
export class ControlErrors {
  @Input({ required: true }) control!: AbstractControl;
  @Input() messages: Record<string, string> = {};
  @Input() submitted = false;

  get visible(): boolean {
    return this.control.invalid && (this.control.touched || this.control.dirty || this.submitted);
  }

  get text(): string {
    const errors = this.control.errors;
    if (!errors) {
      return '';
    }
    const key = Object.keys(errors)[0];
    return this.messages[key] ?? this.fallback(key, errors[key]);
  }

  private fallback(key: string, value: unknown): string {
    switch (key) {
      case 'required':
        return 'This field is required.';
      case 'minlength': {
        const v = value as { requiredLength: number };
        return `Must be at least ${v.requiredLength} characters.`;
      }
      case 'maxlength': {
        const v = value as { requiredLength: number };
        return `Must be at most ${v.requiredLength} characters.`;
      }
      case 'min': {
        const v = value as { min: number };
        return `Must be at least ${v.min}.`;
      }
      case 'greaterThan': {
        const v = value as { min: number };
        return `Must be greater than ${v.min}.`;
      }
      default:
        return 'This field is invalid.';
    }
  }
}
