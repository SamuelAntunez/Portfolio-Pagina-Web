import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StackGrid } from '../../components/stack-grid/stack-grid';
import { TimelineComponent } from '../../components/timeline/timeline';
import {
  avatarInitials,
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
    <section class="mx-auto max-w-5xl px-4 pt-8" style="animation: fadeInUp 0.6s ease-out both;">
      <div class="flex flex-col items-center gap-8 md:flex-row md:items-start">
        <div class="flex size-28 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-3xl font-bold text-base-100 shadow-lg shadow-primary/30 md:size-36 md:text-4xl">
          {{ avatarInitials }}
        </div>
        <div class="text-center md:text-left">
          <h2 class="text-4xl font-bold tracking-tight text-base-content">Sobre mí</h2>
          <p class="mt-4 max-w-2xl text-lg leading-relaxed text-base-content/65">
            {{ aboutBio }}
          </p>
        </div>
      </div>
    </section>

    <!-- Stats -->
    <section class="mx-auto mt-16 max-w-5xl px-4" style="animation: fadeInUp 0.6s ease-out 0.1s both;">
      <div class="flex flex-wrap justify-center gap-4">
        @for (stat of stats; track stat.label) {
          <div class="flex w-[calc(50%-0.5rem)] flex-col items-center rounded-2xl border border-base-300/50 bg-base-200/50 p-6 text-center transition-all hover:border-base-content/20 hover:bg-base-200 md:w-[calc(25%-0.75rem)]">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="mb-3 size-7 text-base-content/40">
              <path [attr.d]="stat.icon" />
            </svg>
            <span class="text-3xl font-bold tracking-tight text-base-content">{{ stat.value }}</span>
            <span class="mt-1 text-sm text-base-content/50">{{ stat.label }}</span>
          </div>
        }
      </div>
    </section>

    <!-- Personal info -->
    <section class="mx-auto mt-16 max-w-5xl px-4" style="animation: fadeInUp 0.6s ease-out 0.15s both;">
      <h3 class="mb-8 text-2xl font-bold tracking-tight text-base-content text-center">Datos personales</h3>
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        @for (item of personalInfo; track item.label) {
          <div class="flex items-center gap-4 rounded-xl border border-base-300/50 bg-base-200/50 px-5 py-4 transition-all hover:border-base-content/20 hover:bg-base-200">
            <div class="flex size-11 shrink-0 items-center justify-center rounded-xl bg-base-content/10">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="size-5 text-base-content/60">
                <path [attr.d]="item.icon" />
              </svg>
            </div>
            <div>
              <p class="text-xs font-medium uppercase tracking-wider text-base-content/40">{{ item.label }}</p>
              <p class="text-sm font-medium text-base-content/80">{{ item.value }}</p>
            </div>
          </div>
        }
      </div>
    </section>

    <!-- StackGrid -->
    <section class="py-16 text-center" style="animation: fadeInUp 0.6s ease-out 0.2s both;">
      <div class="mx-auto max-w-6xl px-4">
        <app-stack-grid />
      </div>
    </section>

    
    <app-timeline [entries]="timeline" [title]="'Trayectoria'" />

    <!-- CTA -->
    <section class="py-20 text-center" style="animation: fadeInUp 0.6s ease-out 0.3s both;">
      <div class="mx-auto max-w-xl px-4">
        <h3 class="text-3xl font-bold tracking-tight text-base-content">{{ ctaText }}</h3>
        <p class="mt-3 text-base text-base-content/65">{{ ctaSubtext }}</p>
        <a
          routerLink="/contacto"
           class="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-content shadow-md shadow-primary/30 transition-all duration-300 hover:brightness-110"
        >
          {{ ctaButtonLabel }}
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4">
            <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
          </svg>
        </a>
      </div>
    </section>
  `,
})
export default class AboutPage {
  protected readonly avatarInitials = avatarInitials;
  protected readonly aboutBio = aboutBio;
  protected readonly stats = stats;
  protected readonly timeline = timeline;
  protected readonly personalInfo = personalInfo;
  protected readonly ctaText = ctaText;
  protected readonly ctaSubtext = ctaSubtext;
  protected readonly ctaButtonLabel = ctaButtonLabel;
}
