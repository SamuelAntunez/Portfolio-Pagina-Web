import {
  Component,
  ElementRef,
  HostListener,
  Inject,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  ViewChild,
  input,
  output,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Proyectos, tipoClasses, tipoLabels, categoriaLabels, categoriaColors } from '../../data/proyectos.data';

@Component({
  selector: 'app-proyecto-modal',
  standalone: true,
  template: `
    <div
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      style="animation: fadeInUp 0.2s ease-out both;"
      (click)="close.emit()"
    >
      <div
        #panel
        role="dialog"
        aria-modal="true"
        aria-labelledby="proyecto-modal-title"
        tabindex="-1"
        (click)="$event.stopPropagation()"
        class="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-base-content/15 bg-base-200 p-6"
      >
        <div class="mb-4 flex items-start justify-between gap-4">
          <h2 id="proyecto-modal-title" class="text-xl font-semibold text-base-content">
            {{ proyecto().title }}
          </h2>
          <button
            type="button"
            (click)="close.emit()"
            aria-label="Cerrar"
            class="shrink-0 rounded-full p-1.5 text-base-content/50 transition-colors hover:bg-base-content/10 hover:text-base-content"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-5" aria-hidden="true">
              <path d="M18 6 6 18" /><path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        @if (proyecto().image) {
          <img
            [src]="proyecto().image"
            [alt]="'Captura del proyecto ' + proyecto().title"
            loading="lazy"
            class="mb-4 aspect-video w-full rounded-lg object-cover"
          />
        } @else if (proyecto().privado) {
          <div
            class="mb-4 flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 px-4 text-center"
            aria-hidden="true"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-7 text-base-content/40" aria-hidden="true">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            <span class="text-sm text-base-content/50">Sin previsualización — proyecto privado</span>
          </div>
        }

        <p class="mb-4 text-sm leading-relaxed text-base-content/70">
          {{ proyecto().description }}
        </p>

        @if (proyecto().highlights.length) {
          <ul class="mb-4 space-y-1.5">
            @for (highlight of proyecto().highlights; track highlight) {
              <li class="flex gap-2 text-sm leading-relaxed text-base-content/70">
                <span class="mt-1.5 size-1 shrink-0 rounded-full bg-primary/60" aria-hidden="true"></span>
                {{ highlight }}
              </li>
            }
          </ul>
        }

        <div class="mb-6 flex flex-wrap gap-1.5">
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
          @for (tag of proyecto().tags; track tag) {
            <span class="rounded-full bg-base-content/10 px-2.5 py-0.5 text-xs font-medium text-base-content/60">{{ tag }}</span>
          }
        </div>

        <div class="flex flex-wrap gap-4">
          @if (proyecto().demo) {
            <a
              [href]="proyecto().demo"
              target="_blank"
              rel="noopener noreferrer"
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
    </div>
  `,
})
export class ProyectoModal implements OnInit, OnDestroy {
  @ViewChild('panel') panelRef?: ElementRef<HTMLElement>;

  readonly proyecto = input.required<Proyectos>();
  readonly close = output<void>();

  protected readonly tipoLabels = tipoLabels;
  protected readonly tipoClasses = tipoClasses;
  protected readonly categoriaLabels = categoriaLabels;
  protected readonly categoriaColors = categoriaColors;

  private readonly isBrowser: boolean;
  private previousOverflow = '';

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    if (!this.isBrowser) return;
    this.previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    this.panelRef?.nativeElement.focus();
  }

  ngOnDestroy(): void {
    if (!this.isBrowser) return;
    document.body.style.overflow = this.previousOverflow;
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.close.emit();
  }
}
