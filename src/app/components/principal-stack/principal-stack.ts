import { Component } from '@angular/core';
import { stackName } from '../../data/stack.data';

@Component({
  selector: 'app-principal-stack',
  standalone: true,
  template: `
    <section class="py-2 text-center" style="animation: fadeInUp 0.6s ease-out 0.15s both;">
      <div class="mx-auto max-w-6xl">
        <h2 class="text-3xl font-bold tracking-tight text-base-content">Tecnologías Principales</h2>

        <div class="mt-8 flex flex-wrap justify-center gap-4">
          @for (item of principalStack; track item.id) {
            <span
              class="group relative flex cursor-default items-center gap-2 rounded-full border-2 border-primary/20 bg-base-200 px-5 py-2.5 text-sm font-medium text-base-content transition-all duration-200 hover:scale-105 hover:border-primary/40 hover:bg-base-300"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" class="size-4 shrink-0" [style.color]="brandColor(item.id)">
                <path [attr.d]="item.icon" />
              </svg>
              {{ item.name }}
            </span>
          }
        </div>
      </div>
    </section>
  `,
})
export class PrincipalStack {
  protected readonly principalStack = stackName.filter((item) => item.level === 'Principal');

  private static readonly brandColors: Record<string, string> = {
    javascript: '#F7DF1E', typescript: '#3178C6', angular: '#DD0031',
    react: '#61DAFB', nodejs: '#339933', nestjs: '#E0234E',
    express: '#9CA3AF', git: '#F05032',
  };

  protected brandColor(id: string): string {
    return PrincipalStack.brandColors[id] || 'currentColor';
  }
}
