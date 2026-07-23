import { Component, signal, ViewChild, ElementRef, AfterViewInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { proyectos, tipoClasses, tipoLabels, categoriaLabels, categoriaColors } from '../../data/proyectos.data';

@Component({
  selector: 'app-proyectos-slider',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="py-16" style="animation: fadeInUp 0.6s ease-out 0.2s both;">
      <div class="mx-auto max-w-6xl px-4">
        <div class="mb-8 flex items-center justify-between text-center">
          <h2 class="text-3xl font-bold tracking-tight text-base-content">Proyectos</h2>
          <a routerLink="/portafolio" class="inline-flex items-center gap-2 text-sm font-medium text-primary/70 transition-colors hover:text-primary">
            Ver todos los proyectos
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4">
              <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
            </svg>
          </a>
        </div>

        <div class="relative" (mouseenter)="pause()" (mouseleave)="resume()">
          @if (showArrows()) {
            <button (click)="prev()" class="absolute left-0 top-1/2 z-10 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-base-300/50 bg-base-200/80 text-primary/60 shadow-md backdrop-blur-sm transition-all hover:bg-base-200 hover:text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-5">
                <path d="m15 18-6-6 6-6"/>
              </svg>
            </button>
          }

          <div #viewport class="overflow-hidden rounded-2xl">
            <div #track class="flex gap-4 max-sm:gap-0" [style.transform]="'translateX(' + offset() + 'px)'" [style.transition]="transitionEnabled() ? 'transform 0.5s ease-in-out' : 'none'">
              @for (proyecto of items(); track proyecto.link) {
                <div class="flex-1 min-w-[200px] max-sm:w-full max-sm:flex-none max-sm:min-w-0">
                  <article class="flex h-full flex-col rounded-xl border border-base-content/15 bg-base-200 p-5 transition-colors hover:border-base-content/30 hover:bg-base-300">
                    <h3 class="mb-1.5 truncate text-lg font-semibold text-base-content">{{ proyecto.title }}</h3>
                    <p class="mb-3 line-clamp-2 text-sm leading-relaxed text-base-content/65">{{ proyecto.description }}</p>
                    <div class="mb-3 flex flex-wrap gap-1.5">
                      <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium {{ tipoClasses[proyecto.tipo] }}">
                        {{ tipoLabels[proyecto.tipo] }}
                      </span>
                      @for (cat of proyecto.categoria; track cat) {
                        <span class="rounded-full px-2.5 py-0.5 text-xs font-medium {{ categoriaColors[cat] }}">
                          {{ categoriaLabels[cat] }}
                        </span>
                      }
                      @for (tag of proyecto.tags.slice(0, 4); track tag) {
                        <span class="rounded-full bg-base-content/10 px-2.5 py-0.5 text-xs font-medium text-base-content/60">{{ tag }}</span>
                      }
                      @if (proyecto.tags.length > 4) {
                        <span class="rounded-full bg-base-content/10 px-2.5 py-0.5 text-xs font-medium text-base-content/60">+{{ proyecto.tags.length - 4 }}</span>
                      }
                    </div>
                    @if (proyecto.link) {
                      <a
                        [href]="proyecto.link"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-primary/60 transition-colors hover:text-primary"
                      >
                        <svg class="size-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12 24 5.37 18.63 0 12 0z"/></svg>
                        Ver en Github
                      </a>
                    }
                  </article>
                </div>
              }
            </div>
          </div>

          @if (showArrows()) {
            <button (click)="next()" class="absolute right-0 top-1/2 z-10 flex size-10 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-base-300/50 bg-base-200/80 text-primary/60 shadow-md backdrop-blur-sm transition-all hover:bg-base-200 hover:text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-5">
                <path d="m9 18 6-6-6-6"/>
              </svg>
            </button>
          }
        </div>
      </div>
    </section>
  `,
})
export class ProyectosSlider implements AfterViewInit, OnDestroy {
  @ViewChild('viewport') viewportRef!: ElementRef<HTMLElement>;
  @ViewChild('track') trackRef!: ElementRef<HTMLElement>;

  protected readonly tipoLabels = tipoLabels;
  protected readonly tipoClasses = tipoClasses;
  protected readonly categoriaLabels = categoriaLabels;
  protected readonly categoriaColors = categoriaColors;

  private readonly cardMin = 200;
  private readonly gap = 16;
  private readonly isBrowser: boolean;
  private animating = false;

  protected items = signal([...proyectos]);
  protected offset = signal(0);
  protected transitionEnabled = signal(true);
  protected showArrows = signal(false);

  private ro: ResizeObserver | null = null;
  private autoTimer: ReturnType<typeof setInterval> | null = null;

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit() {
    if (!this.isBrowser) return;

    this.updateArrowState();

    this.ro = new ResizeObserver(() => {
      this.updateArrowState();
    });
    this.ro.observe(this.viewportRef.nativeElement);
    this.startAutoPlay();
  }

  ngOnDestroy() {
    this.ro?.disconnect();
    this.stopAutoPlay();
  }

  private measureStep(): number {
    const viewport = this.viewportRef?.nativeElement;
    const track = this.trackRef?.nativeElement;
    if (!viewport || !track) return this.cardMin + this.gap;
    if (viewport.clientWidth < 640) return viewport.clientWidth;
    const card = track.firstElementChild as HTMLElement | null;
    if (!card) return this.cardMin + this.gap;
    return card.offsetWidth + this.gap;
  }

  private updateArrowState() {
    const viewport = this.viewportRef?.nativeElement;
    const track = this.trackRef?.nativeElement;
    if (!viewport || !track) return;
    this.showArrows.set(track.scrollWidth > viewport.clientWidth);
  }

  protected next() {
    if (this.animating) return;
    this.animating = true;

    const step = this.measureStep();
    this.transitionEnabled.set(true);
    this.offset.set(-step);

    setTimeout(() => {
      this.items.update((list) => [...list.slice(1), list[0]]);
      this.transitionEnabled.set(false);
      this.offset.set(0);
      this.animating = false;
    }, 500);
    this.resetAutoPlay();
  }

  protected prev() {
    if (this.animating) return;
    this.animating = true;

    const step = this.measureStep();

    this.transitionEnabled.set(false);
    this.items.update((list) => [list[list.length - 1], ...list.slice(0, -1)]);
    this.offset.set(-step);

    setTimeout(() => {
      this.transitionEnabled.set(true);
      this.offset.set(0);
      setTimeout(() => {
        this.animating = false;
      }, 500);
    }, 20);
    this.resetAutoPlay();
  }

  protected pause() {
    this.stopAutoPlay();
  }

  protected resume() {
    this.startAutoPlay();
  }

  private startAutoPlay() {
    if (this.autoTimer) return;
    if (!this.showArrows()) return;
    this.autoTimer = setInterval(() => this.next(), 4000);
  }

  private stopAutoPlay() {
    if (this.autoTimer) {
      clearInterval(this.autoTimer);
      this.autoTimer = null;
    }
  }

  private resetAutoPlay() {
    this.stopAutoPlay();
    this.startAutoPlay();
  }
}
