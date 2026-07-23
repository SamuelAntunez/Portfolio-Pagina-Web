import { Component, input } from '@angular/core';
import { TimelineEntry } from '../../interfaces/timeline.interface';

@Component({
  selector: 'app-timeline',
  standalone: true,
  template: `
    <section class="mx-auto py-3 max-w-7xl px-4" style="animation: fadeInUp 0.6s ease-out 0.3s both;">
      @if (title()) {
        <h3 class="mb-8 text-center text-2xl font-bold tracking-tight text-base-content">{{ title() }}</h3>
      }
      <div class="relative">
        <div class="absolute left-4 top-2 h-[calc(100%-16px)] w-px bg-base-content/20 md:left-1/2 md:-translate-x-1/2"></div>
        @for (entry of entries(); track entry.title; let i = $index) {
          <div class="relative mb-8 pl-10 last:mb-0 md:w-1/2 md:pl-0 {{ i % 2 === 0 ? 'md:pr-5' : 'md:ml-auto md:pl-5' }}">
            <div class="absolute left-2.5 top-2 size-3 rounded-full border-2 border-primary bg-base-100 {{ i % 2 === 0 ? 'md:left-auto md:right-[-6px]' : 'md:left-[-6px]' }}"></div>
            <div class="rounded-2xl border border-base-300/50 bg-base-200/50 p-7 transition-all hover:border-base-content/20 hover:bg-base-200">
              <span class="mb-1 inline-block rounded-full bg-primary/15 px-3 py-0.5 text-base font-semibold text-primary">{{ entry.year }}</span>
              <h4 class="text-2xl font-semibold text-base-content">{{ entry.title }}</h4>
              @if (entry.institution) {
                <p class="mt-0.5 text-base font-medium text-base-content/50">{{ entry.institution }}</p>
              }
              <p class="mt-1 text-lg leading-relaxed text-base-content/65">{{ entry.description }}</p>
              @if (entry.responsibilities && entry.responsibilities.length) {
                <p class="mt-5 text-base font-semibold uppercase tracking-wider text-base-content/40">Responsabilidades</p>
                <ul class="mt-2 space-y-1">
                  @for (resp of entry.responsibilities; track resp) {
                    <li class="flex items-baseline gap-2 text-base text-base-content/70">
                      <span class="shrink-0 text-base-content/30">•</span>
                      {{ resp }}
                    </li>
                  }
                </ul>
              }
              @if (entry.achievements && entry.achievements.length) {
                <p class="mt-5 text-base font-semibold uppercase tracking-wider text-base-content/40">Logros</p>
                <ul class="mt-2 space-y-1">
                  @for (ach of entry.achievements; track ach) {
                    <li class="flex items-baseline gap-2 text-base font-medium text-base-content/80">
                      <svg class="size-5 shrink-0 text-amber-500" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                      {{ ach }}
                    </li>
                  }
                </ul>
              }
              @if (entry.techStack && entry.techStack.length) {
                <div class="mt-5 flex flex-wrap gap-2.5">
                  @for (tech of entry.techStack; track tech) {
                    <span class="inline-block rounded-full bg-primary/15 px-3 py-0.5 text-sm font-medium text-primary">{{ tech }}</span>
                  }
                </div>
              }
            </div>
          </div>
        }
      </div>
    </section>
  `,
})
export class TimelineComponent {
  entries = input.required<TimelineEntry[]>();
  title = input<string>();
}
