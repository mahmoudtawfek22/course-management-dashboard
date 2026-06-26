import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-status-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span
      class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset"
      [class]="classes()"
    >
      <span class="size-1.5 rounded-full" [class]="dotClass()"></span>
      {{ status() }}
    </span>
  `,
})
export class StatusBadge {
  readonly status = input.required<string>();

  protected readonly classes = computed(() => {
    switch (this.status().toLowerCase()) {
      case 'active':
        return 'bg-emerald-50 text-emerald-700 ring-emerald-600/20';
      case 'draft':
        return 'bg-amber-50 text-amber-700 ring-amber-600/20';
      case 'archived':
        return 'bg-slate-100 text-slate-600 ring-slate-500/20';
      default:
        return 'bg-slate-100 text-slate-600 ring-slate-500/20';
    }
  });

  protected readonly dotClass = computed(() => {
    switch (this.status().toLowerCase()) {
      case 'active':
        return 'bg-emerald-500';
      case 'draft':
        return 'bg-amber-500';
      case 'archived':
        return 'bg-slate-400';
      default:
        return 'bg-slate-400';
    }
  });
}
