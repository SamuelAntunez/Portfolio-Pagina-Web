import { Component, ElementRef, HostListener, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
})
export class Navbar {
  private readonly themeService = inject(ThemeService);
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  protected readonly isDark = this.themeService.isDark;
  protected readonly mobileOpen = signal(false);

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.closeMobile();
  }

  @HostListener('document:click', ['$event'])
  protected onDocumentClick(event: MouseEvent): void {
    if (!this.mobileOpen()) return;
    if (!this.elementRef.nativeElement.contains(event.target as Node)) {
      this.closeMobile();
    }
  }

  protected readonly links = [
    { path: '/', label: 'Inicio', icon: 'home' },
    { path: '/sobre-mi', label: 'Sobre mí', icon: 'user' },
    { path: '/portafolio', label: 'Portafolio', icon: 'briefcase' },
    { path: '/formacion', label: 'Formación', icon: 'book' },
    { path: '/experiencia', label: 'Experiencia', icon: 'code' },
    { path: '/contacto', label: 'Contacto', icon: 'mail' },
  ] as const;

  protected toggleTheme(): void {
    this.themeService.toggle();
  }

  protected closeMobile(): void {
    this.mobileOpen.set(false);
  }
}
