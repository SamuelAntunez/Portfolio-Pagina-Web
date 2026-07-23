import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-availability-badge',
  standalone: true,
  template: `
    <section class="relative flex flex-col items-center pt-10 pb-4 sm:pt-16 sm:pb-8" style="animation: fadeInUp 0.6s ease-out both;">
      <span
        class="inline-flex items-center gap-2.5 rounded-full border border-base-content/10 bg-base-200/80 px-5 py-2 text-sm font-medium text-base-content/70 backdrop-blur-sm"
      >
        <span class="relative flex size-3">
          <span
            class="absolute inline-flex size-full animate-ping rounded-full opacity-75"
            [class.bg-success]="isAvailable()"
            [class.bg-error]="!isAvailable()"
          ></span>
          <span
            class="relative inline-flex size-3 rounded-full"
            [class.bg-success]="isAvailable()"
            [class.bg-error]="!isAvailable()"
          ></span>
        </span>
        {{ isAvailable() ? 'Disponible para proyectos' : 'No disponible' }}
      </span>
    </section>
  `,
})
export class AvailabilityBadge {
  protected readonly isAvailable = signal(true);
}
