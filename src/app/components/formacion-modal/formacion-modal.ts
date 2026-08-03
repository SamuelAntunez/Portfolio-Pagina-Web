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
import { FormacionEntry, formacionLabels, formacionColors } from '../../data/formacion.data';

@Component({
  selector: 'app-formacion-modal',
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
        aria-labelledby="formacion-modal-title"
        tabindex="-1"
        (click)="$event.stopPropagation()"
        class="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-base-content/15 bg-base-200 p-6"
      >
        <div class="mb-4 flex items-start justify-between gap-4">
          <h2 id="formacion-modal-title" class="text-xl font-semibold text-base-content">
            {{ entry().title }}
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

        <div class="mb-4 flex flex-wrap items-center gap-2">
          <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium {{ formacionColors[entry().type] }}">
            {{ formacionLabels[entry().type] }}
          </span>
          <span class="text-sm text-base-content/50">{{ entry().institution }} · {{ entry().year }}</span>
        </div>

        <p class="mb-6 text-sm leading-relaxed text-base-content/70">
          {{ entry().description }}
        </p>

        @if (entry().link) {
          <div class="flex flex-wrap gap-4">
            <a
              [href]="entry().link"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary/70"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4" aria-hidden="true">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
              Ver certificado
            </a>
          </div>
        }
      </div>
    </div>
  `,
})
export class FormacionModal implements OnInit, OnDestroy {
  @ViewChild('panel') panelRef?: ElementRef<HTMLElement>;

  readonly entry = input.required<FormacionEntry>();
  readonly close = output<void>();

  protected readonly formacionLabels = formacionLabels;
  protected readonly formacionColors = formacionColors;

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
