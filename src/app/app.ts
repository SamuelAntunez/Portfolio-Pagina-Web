import { Component, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar, Footer],
  templateUrl: './app.html',
})
export class App {
  constructor() {
    const platformId = inject(PLATFORM_ID);
    inject(Router).events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => {
      if (isPlatformBrowser(platformId)) {
        window.scrollTo(0, 0);
      }
    });
  }
}
