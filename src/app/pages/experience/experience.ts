import { Component } from '@angular/core';
import { TimelineComponent } from '../../components/timeline/timeline';
import { experience } from '../../data/experience.data';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [TimelineComponent],
  template: `
    <section
      class="flex flex-col items-center pt-8 pb-16"
      style="animation: fadeInUp 0.6s ease-out both;"
    >
      <h1 class="text-4xl font-bold tracking-tight text-base-content text-center">Experiencia</h1>
      <p class="mt-4 max-w-xl text-lg text-base-content/65 text-center">Mi trayectoria profesional.</p>
      <app-timeline [entries]="experience" />
    </section>
  `,
})
export default class ExperiencePage {
  protected readonly experience = experience;
}
