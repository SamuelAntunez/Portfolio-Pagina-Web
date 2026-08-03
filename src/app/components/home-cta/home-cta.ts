import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home-cta',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="py-10 text-center" style="animation: fadeInUp 0.6s ease-out both;">
      <div class="mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-4">
        <a
          href="/Samuel_Antunez_CV_1page.pdf"
          download
          class="inline-flex items-center gap-2 rounded-xl border-2 border-primary/40 bg-transparent px-6 py-3 text-sm font-semibold text-base-content shadow-sm transition-all duration-300 hover:scale-105 hover:border-primary hover:bg-primary/10 hover:shadow-md hover:shadow-primary/20"
          style="animation: fadeInUp 0.5s ease-out 0.1s both;"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          Descargar CV
        </a>
                <a
          routerLink="/portafolio"
           class="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-content shadow-md shadow-primary/30 transition-all duration-300 hover:scale-105 hover:brightness-110 hover:shadow-lg hover:shadow-primary/40"
          style="animation: fadeInUp 0.5s ease-out both;"
        >
          Ver Proyectos
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4" aria-hidden="true">
            <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
          </svg>
        </a>
      </div>
    </section>
  `,
})
export class HomeCta {}
