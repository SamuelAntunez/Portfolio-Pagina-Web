import { Component } from '@angular/core';
import { TimelineComponent } from '../../components/timeline/timeline';
import { experience } from '../../data/experience.data';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [TimelineComponent],
  template: `
    <section
      class="flex pt-8 flex-col items-center pb-16 "
      style="animation: fadeInUp 0.6s ease-out both;"
    >
      <h2 class="text-4xl font-bold tracking-tight text-base-content text-center">Experiencia</h2>
      <p class="mt-4 max-w-xl text-base-content/65 text-center">Mi trayectoria profesional.</p>
      <app-timeline [entries]="experience"  />
    </section>
  `,
})
export default class ExperiencePage {
  protected readonly experience = experience;
}
