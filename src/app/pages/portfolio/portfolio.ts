import { Component, computed, signal } from '@angular/core';
import { proyectos, categoriaLabels, type Proyectos, type ProyectoCategoria } from '../../data/proyectos.data';
import { ProyectoCard } from '../../components/proyecto-card/proyecto-card';
import { ProyectoModal } from '../../components/proyecto-modal/proyecto-modal';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [ProyectoCard, ProyectoModal],
  template: `
    <section class="pt-8 pb-16" style="animation: fadeInUp 0.6s ease-out both;">
      <h1 class="mb-2 text-4xl font-bold tracking-tight text-base-content text-center">Portafolio</h1>
      <p class="mb-8 text-lg text-base-content/65 text-center">
        Proyectos en los que he trabajado. Incluye proyectos personales, trabajos y cursos.
      </p>

      <!-- Filter -->
      <div class="mb-10 flex flex-wrap justify-center gap-2" style="animation: fadeInUp 0.6s ease-out 0.1s both;">
        <button
          type="button"
          (click)="activeFilter.set(null)"
          class="rounded-full px-4 py-1.5 text-sm font-medium transition-all
            {{ activeFilter() === null
              ? 'bg-primary text-primary-content'
              : 'bg-base-content/10 text-base-content/60 hover:bg-base-content/20 hover:text-base-content' }}"
        >
          Todas
        </button>
        @for (cat of filterCategories(); track cat) {
          <button
            type="button"
            (click)="activeFilter.set(cat)"
            class="rounded-full px-4 py-1.5 text-sm font-medium transition-all
              {{ activeFilter() === cat
                ? 'bg-primary text-primary-content'
                : 'bg-base-content/10 text-base-content/60 hover:bg-base-content/20 hover:text-base-content' }}"
          >
            {{ categoriaLabels[cat] }}
          </button>
        }
      </div>

      <!-- Grid -->
      <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" style="animation: fadeInUp 0.6s ease-out 0.2s both;">
        @for (proyecto of filtered(); track proyecto.title) {
          <app-proyecto-card [proyecto]="proyecto" [clickable]="true" (cardClick)="selected.set(proyecto)" />
        }
      </div>
    </section>

    @if (selected(); as p) {
      <app-proyecto-modal [proyecto]="p" (close)="selected.set(null)" />
    }
  `,
})
export default class PortfolioPage {
  protected readonly proyectos = proyectos;
  protected readonly categoriaLabels = categoriaLabels;

  protected readonly activeFilter = signal<ProyectoCategoria | null>(null);
  protected readonly selected = signal<Proyectos | null>(null);

  protected readonly filterCategories = computed<ProyectoCategoria[]>(() =>
    [...new Set(this.proyectos.flatMap((p) => p.categoria))].sort(),
  );

  protected readonly filtered = computed(() => {
    const filter = this.activeFilter();
    if (!filter) return this.proyectos;
    return this.proyectos.filter((p) => p.categoria.includes(filter));
  });
}
