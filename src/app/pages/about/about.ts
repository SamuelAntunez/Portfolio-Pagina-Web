import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StackGrid } from '../../components/stack-grid/stack-grid';
import { TimelineComponent } from '../../components/timeline/timeline';
import {
  aboutBio,
  stats,
  timeline,
  personalInfo,
  ctaText,
  ctaSubtext,
  ctaButtonLabel,
} from '../../data/about.data';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, StackGrid, TimelineComponent],
  template: `
    <!-- Hero -->
    <section class="pt-8" style="animation: fadeInUp 0.6s ease-out both;">
      <div class="flex flex-col items-center gap-8 md:flex-row md:items-start">
        <img
          src="/foto-sobre-mi.jpg"
          alt="Foto de Samuel"
          class="size-40 shrink-0 rounded-full object-cover shadow-lg shadow-primary/30 md:size-52"
        />
        <div class="text-center md:text-left">
          <h1 class="text-4xl font-bold tracking-tight text-base-content">Sobre mí</h1>
          <p class="mt-4 max-w-2xl text-lg leading-relaxed text-base-content/65">
            {{ aboutBio }}
          </p>
        </div>
      </div>
    </section>

    <!-- Personal info -->
    <section class="mt-10" style="animation: fadeInUp 0.6s ease-out 0.05s both;">
      <dl class="flex flex-wrap justify-center gap-x-8 gap-y-3 text-center">
        @for (item of personalInfo; track item.label) {
          <div class="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="size-4 shrink-0 text-base-content/40" aria-hidden="true">
              <path [attr.d]="item.icon" />
            </svg>
            <dt class="text-sm text-base-content/50">{{ item.label }}:</dt>
            <dd class="text-sm font-medium text-base-content/80">{{ item.value }}</dd>
          </div>
        }
      </dl>
    </section>

    <!-- Stats -->
    <section class="mt-16" style="animation: fadeInUp 0.6s ease-out 0.1s both;">
      <div class="flex flex-wrap justify-center gap-4">
        @for (stat of stats; track stat.label) {
          <div class="flex w-[calc(50%-0.5rem)] flex-col items-center rounded-xl border border-base-content/15 bg-base-200 p-6 text-center transition-colors hover:border-base-content/30 hover:bg-base-300 md:w-[calc(25%-0.75rem)]">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="mb-3 size-7 text-base-content/40" aria-hidden="true">
              <path [attr.d]="stat.icon" />
            </svg>
            <span class="text-3xl font-bold tracking-tight text-base-content">{{ stat.value }}</span>
            <span class="mt-1 text-sm text-base-content/50">{{ stat.label }}</span>
          </div>
        }
      </div>
    </section>

    <!-- StackGrid -->
    <section class="py-16 text-center" style="animation: fadeInUp 0.6s ease-out 0.2s both;">
      <app-stack-grid />
    </section>

    <app-timeline [entries]="timeline" [title]="'Trayectoria'" />

    <!-- CTA -->
    <section class="py-16 text-center" style="animation: fadeInUp 0.6s ease-out 0.3s both;">
      <div class="mx-auto max-w-xl">
        <h2 class="text-2xl font-bold tracking-tight text-base-content">{{ ctaText }}</h2>
        <p class="mt-3 text-base text-base-content/65">{{ ctaSubtext }}</p>
        <a
          routerLink="/contacto"
           class="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-content shadow-md shadow-primary/30 transition-all duration-300 hover:brightness-110"
        >
          {{ ctaButtonLabel }}
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4" aria-hidden="true">
            <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
          </svg>
        </a>
      </div>
    </section>
  `,
})
export default class AboutPage {
  protected readonly aboutBio = aboutBio;
  protected readonly stats = stats;
  protected readonly timeline = timeline;
  protected readonly personalInfo = personalInfo;
  protected readonly ctaText = ctaText;
  protected readonly ctaSubtext = ctaSubtext;
  protected readonly ctaButtonLabel = ctaButtonLabel;
}
