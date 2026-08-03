import { Component, input, output } from '@angular/core';
import { Proyectos, tipoClasses, tipoLabels, categoriaLabels, categoriaColors } from '../../data/proyectos.data';

@Component({
  selector: 'app-proyecto-card',
  standalone: true,
  template: `
    <article
      [class.cursor-pointer]="clickable()"
      [attr.role]="clickable() ? 'button' : null"
      [attr.tabindex]="clickable() ? 0 : null"
      [attr.aria-label]="clickable() ? 'Ver más detalles de ' + proyecto().title : null"
      (click)="onCardClick()"
      (keydown.enter)="onCardClick()"
      (keydown.space)="onCardClick($event)"
      class="flex h-full flex-col overflow-hidden rounded-xl border border-base-content/15 bg-base-200 transition-colors hover:border-base-content/30 hover:bg-base-300"
    >
      @if (proyecto().image) {
        <img
          [src]="proyecto().image"
          [alt]="'Captura del proyecto ' + proyecto().title"
          loading="lazy"
          width="640"
          height="360"
          class="aspect-video w-full object-cover"
        />
      } @else if (proyecto().privado) {
        <div
          class="flex aspect-video w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary/20 to-accent/20 px-4 text-center"
          aria-hidden="true"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-6 text-base-content/40" aria-hidden="true">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          <span class="text-xs text-base-content/50">Sin previsualización — proyecto privado</span>
        </div>
      } @else {
        <div
          class="flex aspect-video w-full items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20 text-2xl font-bold tracking-tight text-base-content/40"
          aria-hidden="true"
        >
          {{ initials() }}
        </div>
      }

      <div class="flex flex-1 flex-col p-5">
        <h3
          class="mb-1.5 text-lg font-semibold text-base-content"
          [class.truncate]="compact()"
          [class.line-clamp-2]="!compact()"
          [class.min-h-14]="!compact()"
        >
          {{ proyecto().title }}
        </h3>
        <p
          class="mb-3 text-sm leading-relaxed text-base-content/65"
          [class.line-clamp-2]="compact()"
          [class.line-clamp-5]="!compact()"
          [class.min-h-32]="!compact()"
        >
          {{ proyecto().description }}
        </p>

        <div class="mb-4 flex flex-wrap gap-1.5">
          @if (proyecto().privado) {
            <span class="inline-flex items-center gap-1 rounded-full bg-base-content/10 px-2.5 py-0.5 text-xs font-medium text-base-content/60">
              🔒 Privado
            </span>
          }
          <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium {{ tipoClasses[proyecto().tipo] }}">
            {{ tipoLabels[proyecto().tipo] }}
          </span>
          @for (cat of proyecto().categoria; track cat) {
            <span class="rounded-full px-2.5 py-0.5 text-xs font-medium {{ categoriaColors[cat] }}">
              {{ categoriaLabels[cat] }}
            </span>
          }
          @for (tag of visibleTags(); track tag) {
            <span class="rounded-full bg-base-content/10 px-2.5 py-0.5 text-xs font-medium text-base-content/60">{{ tag }}</span>
          }
          @if (hiddenTagCount() > 0) {
            <span class="rounded-full bg-base-content/10 px-2.5 py-0.5 text-xs font-medium text-base-content/60">+{{ hiddenTagCount() }}</span>
          }
        </div>

        <div class="mt-auto flex flex-wrap gap-4">
          @if (proyecto().demo) {
            <a
              [href]="proyecto().demo"
              target="_blank"
              rel="noopener noreferrer"
              (click)="$event.stopPropagation()"
              class="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary/70"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4" aria-hidden="true">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
              Ver demo
            </a>
          }
          @if (proyecto().link) {
            <a
              [href]="proyecto().link"
              target="_blank"
              rel="noopener noreferrer"
              (click)="$event.stopPropagation()"
              class="inline-flex items-center gap-1.5 text-sm font-medium text-primary/60 transition-colors hover:text-primary"
            >
              <svg class="size-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12 24 5.37 18.63 0 12 0z"/></svg>
              Ver en GitHub
            </a>
          }
          @if (!proyecto().demo && !proyecto().link) {
            <span class="text-sm text-base-content/45">Código privado — sin demo pública</span>
          }
        </div>
      </div>
    </article>
  `,
})
export class ProyectoCard {
  readonly proyecto = input.required<Proyectos>();
  readonly compact = input(false);
  readonly clickable = input(false);
  readonly cardClick = output<void>();

  protected onCardClick(event?: Event): void {
    if (!this.clickable()) return;
    event?.preventDefault();
    this.cardClick.emit();
  }

  protected readonly tipoLabels = tipoLabels;
  protected readonly tipoClasses = tipoClasses;
  protected readonly categoriaLabels = categoriaLabels;
  protected readonly categoriaColors = categoriaColors;

  protected readonly maxVisibleTags = 4;

  protected visibleTags(): string[] {
    return this.proyecto().tags.slice(0, this.maxVisibleTags);
  }

  protected hiddenTagCount(): number {
    return Math.max(0, this.proyecto().tags.length - this.maxVisibleTags);
  }

  protected initials(): string {
    return this.proyecto()
      .title.split(/\s|-/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0])
      .join('')
      .toUpperCase();
  }
}
