import { Component, computed, signal } from '@angular/core';
import { proyectos, tipoClasses, tipoLabels, categoriaLabels, categoriaColors, type ProyectoCategoria } from '../../data/proyectos.data';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [],
  template: `
    <section class="mx-auto max-w-6xl px-4 pt-8 pb-2" style="animation: fadeInUp 0.6s ease-out both;">
      <h2 class="mb-2 text-4xl font-bold tracking-tight text-base-content text-center">Portafolio</h2>
      <p class="mb-8 text-base-content/65 text-center">
        Proyectos personales y académicos que reflejan mi experiencia como desarrollador Full Stack.
      </p>

      <!-- Filter -->
      <div class="mb-10 flex flex-wrap gap-2" style="animation: fadeInUp 0.6s ease-out 0.1s both;">
        <button
          (click)="activeFilter.set(null)"
          class="rounded-full px-4 py-1.5 text-sm font-medium transition-all
            {{ activeFilter() === null
              ? 'bg-base-content text-base-200'
              : 'bg-base-content/10 text-base-content/60 hover:bg-base-content/20 hover:text-base-content' }}"
        >
          Todas
        </button>
        @for (cat of filterCategories(); track cat) {
          <button
            (click)="activeFilter.set(cat)"
            class="rounded-full px-4 py-1.5 text-sm font-medium transition-all
              {{ activeFilter() === cat
                ? 'bg-base-content text-base-200'
                : 'bg-base-content/10 text-base-content/60 hover:bg-base-content/20 hover:text-base-content' }}"
          >
            {{ categoriaLabels[cat] }}
          </button>
        }
      </div>

      <!-- Grid -->
      <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 pb-13" style="animation: fadeInUp 0.6s ease-out 0.2s both;">
        @for (proyecto of filtered(); track proyecto.link) {
          <article class="group flex flex-col rounded-2xl border border-base-300/50 bg-base-200/50 p-6 transition-all duration-300 hover:border-base-content/20 hover:shadow-lg hover:shadow-base-content/5">
            <h3 class="mb-2 text-xl font-semibold text-base-content">{{ proyecto.title }}</h3>
            <p class="mb-4 text-sm leading-relaxed text-base-content/65">{{ proyecto.description }}</p>

            <div class="mb-5 flex flex-wrap gap-2">
              <span class="inline-flex rounded-full px-3 py-1 text-xs font-medium {{ tipoClasses[proyecto.tipo] }}">
                {{ tipoLabels[proyecto.tipo] }}
              </span>
              @for (cat of proyecto.categoria; track cat) {
                <span class="rounded-full px-3 py-1 text-xs font-medium {{ categoriaColors[cat] }}">
                  {{ categoriaLabels[cat] }}
                </span>
              }
              @for (tag of proyecto.tags; track tag) {
                <span class="rounded-full bg-base-content/10 px-3 py-1 text-xs font-medium text-base-content/60">
                  {{ tag }}
                </span>
              }
            </div>

            @if (proyecto.link) {
              <a
                [href]="proyecto.link"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-auto inline-flex items-center gap-2 text-sm font-medium text-base-content/60 transition-colors hover:text-base-content"
              >
                <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12 24 5.37 18.63 0 12 0z"/></svg>
                Ver en GitHub
              </a>
            }
          </article>
        }
      </div>
    </section>
  `,
})
export default class PortfolioPage {
  protected readonly proyectos = proyectos;
  protected readonly tipoLabels = tipoLabels;
  protected readonly tipoClasses = tipoClasses;
  protected readonly categoriaLabels = categoriaLabels;
  protected readonly categoriaColors = categoriaColors;

  protected readonly activeFilter = signal<ProyectoCategoria | null>(null);

  protected readonly filterCategories = computed<ProyectoCategoria[]>(() =>
    [...new Set(this.proyectos.flatMap((p) => p.categoria))].sort(),
  );

  protected readonly filtered = computed(() => {
    const filter = this.activeFilter();
    if (!filter) return this.proyectos;
    return this.proyectos.filter((p) => p.categoria.includes(filter));
  });
}
