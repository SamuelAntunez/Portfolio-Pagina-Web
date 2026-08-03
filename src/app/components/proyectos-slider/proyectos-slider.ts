import { Component, signal, computed, ViewChild, ElementRef, AfterViewInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { proyectos, type Proyectos } from '../../data/proyectos.data';
import { ProyectoCard } from '../proyecto-card/proyecto-card';
import { ProyectoModal } from '../proyecto-modal/proyecto-modal';

@Component({
  selector: 'app-proyectos-slider',
  standalone: true,
  imports: [RouterLink, ProyectoCard, ProyectoModal],
  template: `
    <section class="py-16" style="animation: fadeInUp 0.6s ease-out 0.2s both;">
      <div class="mb-8 flex items-center justify-between">
        <h2 class="text-2xl font-bold tracking-tight text-base-content">Proyectos Destacados</h2>
        <a routerLink="/portafolio" class="inline-flex items-center gap-2 text-sm font-medium text-primary/70 transition-colors hover:text-primary">
          Ver todos los proyectos
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4" aria-hidden="true">
            <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
          </svg>
        </a>
      </div>

      <div class="relative" (mouseenter)="pause()" (mouseleave)="resume()">
        @if (showArrows()) {
          <button type="button" (click)="prev()" aria-label="Proyecto anterior" class="absolute left-0 top-1/2 z-10 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-base-300/50 bg-base-200/80 text-primary/60 shadow-md backdrop-blur-sm transition-all hover:bg-base-200 hover:text-primary">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-5" aria-hidden="true">
              <path d="m15 18-6-6 6-6"/>
            </svg>
          </button>
        }

        <div #viewport class="overflow-hidden rounded-2xl">
          <div #track class="flex gap-4" style="will-change: transform;" [style.transform]="'translateX(' + offset() + 'px)'" [style.transition]="transitionEnabled() ? 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)' : 'none'">
            @for (proyecto of items(); track proyecto.title) {
              <div class="flex-none" [style.width]="cardWidth()">
                <app-proyecto-card [proyecto]="proyecto" [compact]="true" [clickable]="true" (cardClick)="openModal(proyecto)" />
              </div>
            }
          </div>
        </div>

        @if (showArrows()) {
          <button type="button" (click)="next()" aria-label="Siguiente proyecto" class="absolute right-0 top-1/2 z-10 flex size-10 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-base-300/50 bg-base-200/80 text-primary/60 shadow-md backdrop-blur-sm transition-all hover:bg-base-200 hover:text-primary">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-5" aria-hidden="true">
              <path d="m9 18 6-6-6-6"/>
            </svg>
          </button>
        }
      </div>
    </section>

    @if (selected(); as p) {
      <app-proyecto-modal [proyecto]="p" (close)="onModalClose()" />
    }
  `,
})
export class ProyectosSlider implements AfterViewInit, OnDestroy {
  @ViewChild('viewport') viewportRef!: ElementRef<HTMLElement>;
  @ViewChild('track') trackRef!: ElementRef<HTMLElement>;

  private readonly cardMin = 220;
  private readonly gap = 16;
  private readonly isBrowser: boolean;
  private animating = false;

  private readonly featured = proyectos.filter((p) => p.featured);
  protected items = signal([...(this.featured.length ? this.featured : proyectos)]);
  protected offset = signal(0);
  protected transitionEnabled = signal(true);
  protected showArrows = signal(false);
  protected perView = signal(1);
  protected cardWidth = computed(() => `calc((100% - ${(this.perView() - 1) * this.gap}px) / ${this.perView()})`);
  protected selected = signal<Proyectos | null>(null);
  private reducedMotion = false;

  private ro: ResizeObserver | null = null;
  private autoTimer: ReturnType<typeof setInterval> | null = null;

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit() {
    if (!this.isBrowser) return;

    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.updatePerView();
    this.updateArrowState();

    this.ro = new ResizeObserver(() => {
      this.updatePerView();
      this.updateArrowState();
    });
    this.ro.observe(this.viewportRef.nativeElement);
    this.startAutoPlay();
  }

  ngOnDestroy() {
    this.ro?.disconnect();
    this.stopAutoPlay();
  }

  private updatePerView() {
    const width = this.viewportRef?.nativeElement.clientWidth ?? 0;
    this.perView.set(width < 640 ? 1 : width < 1024 ? 2 : 3);
  }

  private measureStep(): number {
    const track = this.trackRef?.nativeElement;
    if (!track) return this.cardMin + this.gap;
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

    if (this.reducedMotion) {
      this.items.update((list) => [...list.slice(1), list[0]]);
      this.animating = false;
      this.resetAutoPlay();
      return;
    }

    this.transitionEnabled.set(true);
    this.offset.set(-step);

    this.onTransitionEnd(() => {
      this.items.update((list) => [...list.slice(1), list[0]]);
      this.transitionEnabled.set(false);
      this.offset.set(0);
      this.animating = false;
    });
    this.resetAutoPlay();
  }

  protected prev() {
    if (this.animating) return;
    this.animating = true;

    const step = this.measureStep();

    if (this.reducedMotion) {
      this.items.update((list) => [list[list.length - 1], ...list.slice(0, -1)]);
      this.animating = false;
      this.resetAutoPlay();
      return;
    }

    this.transitionEnabled.set(false);
    this.items.update((list) => [list[list.length - 1], ...list.slice(0, -1)]);
    this.offset.set(-step);

    // Wait two frames so the browser paints the jump before the transition re-enables,
    // otherwise it can get collapsed into the same frame and skip the animation.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        this.transitionEnabled.set(true);
        this.offset.set(0);

        this.onTransitionEnd(() => {
          this.animating = false;
        });
      });
    });
    this.resetAutoPlay();
  }

  private onTransitionEnd(callback: () => void) {
    const track = this.trackRef?.nativeElement;
    if (!track) {
      callback();
      return;
    }
    const handler = (event: TransitionEvent) => {
      if (event.target !== track || event.propertyName !== 'transform') return;
      track.removeEventListener('transitionend', handler);
      callback();
    };
    track.addEventListener('transitionend', handler);
  }

  protected pause() {
    this.stopAutoPlay();
  }

  protected resume() {
    this.startAutoPlay();
  }

  protected openModal(proyecto: Proyectos) {
    this.selected.set(proyecto);
    this.stopAutoPlay();
  }

  protected onModalClose() {
    this.selected.set(null);
    this.startAutoPlay();
  }

  private startAutoPlay() {
    if (this.autoTimer) return;
    if (this.selected()) return;
    if (!this.showArrows()) return;
    if (this.isBrowser && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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
