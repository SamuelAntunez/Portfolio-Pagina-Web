import { Component } from '@angular/core';
import {
  formacion,
  formacionLabels,
  formacionColors,
} from '../../data/formacion.data';

@Component({
  selector: 'app-formacion',
  standalone: true,
  imports: [],
  template: `
    <section class="mx-auto max-w-5xl px-4 pt-8" style="animation: fadeInUp 0.6s ease-out both;">
      <h2 class="text-center text-4xl font-bold tracking-tight text-base-content">Formación</h2>
      <p class="mt-3 text-center text-lg text-base-content/65">
        Estudios, cursos y certificaciones que respaldan mi perfil profesional.
      </p>
    </section>

    <section class="mx-auto mt-12 max-w-5xl px-4 pb-13" style="animation: fadeInUp 0.6s ease-out 0.1s both;">
      <div class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        @for (item of formacion; track item.title) {
          <div class="flex flex-col rounded-2xl border border-base-300/50 bg-base-200/50 p-6 transition-all hover:border-base-content/20 hover:bg-base-200">
            <span class="mb-3 inline-flex self-start rounded-full px-3 py-1 text-xs font-medium {{ formacionColors[item.type] }}">
              {{ formacionLabels[item.type] }}
            </span>
            <h4 class="text-lg font-semibold text-base-content">{{ item.title }}</h4>
            <p class="mt-0.5 text-sm text-base-content/50">{{ item.institution }} · {{ item.year }}</p>
            <p class="mt-2 flex-1 text-sm leading-relaxed text-base-content/65">{{ item.description }}</p>
            @if (item.link) {
              <a
                [href]="item.link"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-base-content/50 transition-colors hover:text-base-content"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
                Ver certificado
              </a>
            }
          </div>
        }
      </div>
    </section>
  `,
})
export default class FormacionPage {
  protected readonly formacion = formacion;
  protected readonly formacionLabels = formacionLabels;
  protected readonly formacionColors = formacionColors;
}
