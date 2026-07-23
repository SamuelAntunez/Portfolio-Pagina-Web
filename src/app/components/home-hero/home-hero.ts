import { Component } from '@angular/core';

@Component({
  selector: 'app-home-hero',
  standalone: true,
  template: `
    <section class="flex min-h-[30dvh] flex-col items-center justify-center text-center" style="animation: fadeInUp 0.6s ease-out 0.1s both;">
      <h1 class="text-3xl font-bold tracking-tight text-base-content sm:text-5xl">
        Samuel Antunez
      </h1>
      <h3 class="mt-2 text-xl font-semibold tracking-tight text-base-content/60 sm:text-3xl">
        Ingeniero de Sistemas | Desarrollador Full Stack.
      </h3>
      <p class="mt-4 max-w-2xl text-xl text-base-content/65">
        Especializado en arquitectura limpia, código mantenible, aplicaciones escalables y soluciones de software de alta calidad.
      </p>
    </section>
  `,
})
export class HomeHero {}
