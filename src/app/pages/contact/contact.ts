import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { socialLinks } from '../../data/social.data';
import { EmailService, RateLimitError } from '../../services/email.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="pt-8 pb-16">
      <div class="mb-12 text-center" style="animation: fadeInUp 0.6s ease-out both;">
        <h1 class="mb-2 text-4xl font-bold tracking-tight text-base-content">Contacto</h1>
        <p class="text-lg text-base-content/65">
          Estoy abierto a nuevas oportunidades. Si tienes un proyecto en mente o solo quieres
          saludar, no dudes en escribirme.
        </p>
      </div>

      <div class="grid gap-10 md:grid-cols-5">
        <!-- Form -->
        <div class="md:col-span-3" style="animation: fadeInUp 0.6s ease-out 0.1s both;">
          <div class="rounded-xl border border-base-content/15 bg-base-200 p-6 md:p-8 transition-colors hover:border-base-content/30 hover:bg-base-300">
            <h2 class="mb-6 text-lg font-semibold text-base-content">Envíame un mensaje</h2>

            <form #contactForm="ngForm" (ngSubmit)="submit(contactForm)" class="space-y-5">
              <!-- Honeypot -->
              <input
                name="honeypot"
                [(ngModel)]="honeypot"
                class="absolute left-[9999px] top-[9999px] size-0"
                tabindex="-1"
                autocomplete="off"
              />

              <div>
                <label for="nombre" class="mb-1.5 block text-sm font-medium text-base-content/80"
                  >Nombre completo</label
                >
                <input
                  #nombreRef="ngModel"
                  id="nombre"
                  name="nombre"
                  [(ngModel)]="nombre"
                  required
                  minlength="3"
                  placeholder="Tu nombre"
                  class="w-full rounded-xl border border-base-300/50 bg-base-100/50 px-4 py-2.5 text-sm text-base-content transition-all placeholder:text-base-content/30 focus:border-primary/40 focus:ring-1 focus:ring-primary/30"
                />
                @if (nombreRef.invalid && nombreRef.touched) {
                  <p class="mt-1 text-xs text-error/80">Mínimo 3 caracteres</p>
                }
              </div>

              <div>
                <label for="email" class="mb-1.5 block text-sm font-medium text-base-content/80"
                  >Email</label
                >
                <input
                  #emailRef="ngModel"
                  id="email"
                  name="email"
                  type="email"
                  [(ngModel)]="email"
                  required
                  email
                  placeholder="tu@email.com"
                  class="w-full rounded-xl border border-base-300/50 bg-base-100/50 px-4 py-2.5 text-sm text-base-content transition-all placeholder:text-base-content/30 focus:border-primary/40 focus:ring-1 focus:ring-primary/30"
                />
                @if (emailRef.invalid && emailRef.touched) {
                  <p class="mt-1 text-xs text-error/80">Ingresa un email válido</p>
                }
              </div>

              <div>
                <label for="asunto" class="mb-1.5 block text-sm font-medium text-base-content/80"
                  >Asunto</label
                >
                <select
                  #asuntoRef="ngModel"
                  id="asunto"
                  name="asunto"
                  [(ngModel)]="asunto"
                  required
                  class="w-full rounded-xl border border-base-300/50 bg-base-100/50 px-4 py-2.5 text-sm text-base-content transition-all focus:border-primary/40 focus:ring-1 focus:ring-primary/30"
                >
                  <option value="" disabled selected>Selecciona una opción</option>
                  <option value="Oferta laboral">Oferta laboral</option>
                  <option value="Colaboración">Colaboración</option>
                  <option value="Consulta">Consulta</option>
                  <option value="Freelance">Freelance</option>
                  <option value="Otro">Otro</option>
                </select>
                @if (asuntoRef.invalid && asuntoRef.touched) {
                  <p class="mt-1 text-xs text-error/80">Selecciona un asunto</p>
                }
              </div>

              <div>
                <label for="mensaje" class="mb-1.5 block text-sm font-medium text-base-content/80"
                  >Mensaje</label
                >
                <textarea
                  #mensajeRef="ngModel"
                  id="mensaje"
                  name="mensaje"
                  [(ngModel)]="mensaje"
                  required
                  minlength="10"
                  rows="5"
                  placeholder="Cuéntame sobre tu proyecto o consulta..."
                  class="w-full resize-none rounded-xl border border-base-300/50 bg-base-100/50 px-4 py-2.5 text-sm text-base-content transition-all placeholder:text-base-content/30 focus:border-primary/40 focus:ring-1 focus:ring-primary/30"
                ></textarea>
                @if (mensajeRef.invalid && mensajeRef.touched) {
                  <p class="mt-1 text-xs text-error/80">Mínimo 10 caracteres</p>
                }
              </div>

              <button
                type="submit"
                [disabled]="contactForm.invalid || status() === 'sending'"
                class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-content shadow-md shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
              >
                @if (status() === 'sending') {
                  <svg class="size-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle
                      class="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      stroke-width="4"
                    />
                    <path
                      class="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Enviando...
                } @else {
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    class="size-4" aria-hidden="true"
                  >
                    <path d="M22 2 11 13" />
                    <path d="M22 2 15 22 11 13 2 9 22 2z" />
                  </svg>
                  Enviar mensaje
                }
              </button>
              <div aria-live="polite">
                @if (status() === 'success') {
                  <div class="rounded-xl bg-success/15 px-4 py-3 text-sm font-medium text-success">
                    Mensaje enviado con éxito. Te responderé pronto.
                  </div>
                }
                @if (status() === 'error') {
                  <div class="rounded-xl bg-error/15 px-4 py-3 text-sm font-medium text-error">
                    Error al enviar el mensaje. Intenta de nuevo más tarde.
                  </div>
                }
                @if (status() === 'rateLimit') {
                  <div class="rounded-xl bg-warning/15 px-4 py-3 text-sm font-medium text-warning">
                    Has enviado un mensaje recientemente. Espera un minuto antes de intentar de nuevo.
                  </div>
                }
                @if (status() === 'tooFast') {
                  <div class="rounded-xl bg-warning/15 px-4 py-3 text-sm font-medium text-warning">
                    Espera un momento antes de enviar el formulario.
                  </div>
                }
              </div>
            </form>
          </div>
        </div>

        <!-- Info sidebar -->
        <div class="space-y-6 md:col-span-2" style="animation: fadeInUp 0.6s ease-out 0.2s both;">
          <!-- Conectemos -->
          <div class="rounded-xl border border-base-content/15 bg-base-200 p-6 transition-colors hover:border-base-content/30 hover:bg-base-300">
            <h2 class="mb-1 text-lg font-semibold text-base-content">Conectemos</h2>
            <p class="mb-4 text-sm text-base-content/65">Encuéntrame en estas plataformas</p>
            <div class="grid grid-cols-2 gap-3">
              @for (social of socialLinks; track social.id) {
                <a
                  [href]="social.url"
                  [target]="social.url.startsWith('http') ? '_blank' : null"
                  [rel]="social.url.startsWith('http') ? 'noopener noreferrer' : null"
                  class="flex items-center gap-3 rounded-xl border border-base-300/50 px-4 py-3 text-sm font-medium text-base-content/70 transition-all hover:border-primary/20 hover:bg-primary/5 hover:text-primary"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" class="size-5 shrink-0" [style.color]="socialColor(social.id)" aria-hidden="true">
                    <path [attr.d]="social.icon" />
                  </svg>
                  {{ social.name }}
                </a>
              }
            </div>
          </div>

          <!-- Ubicación -->
          <div class="rounded-xl border border-base-content/15 bg-base-200 p-6 transition-colors hover:border-base-content/30 hover:bg-base-300">
            <h2 class="mb-1 text-lg font-semibold text-base-content">Ubicación</h2>
            <p class="mb-3 text-sm text-base-content/65">Dónde encontrarme</p>
            <div class="space-y-2 text-sm text-base-content/70">
              <div class="flex items-center gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  class="size-4 shrink-0 text-base-content/50" aria-hidden="true"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Caracas, Venezuela
              </div>
              <div class="flex items-center gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  class="size-4 shrink-0 text-base-content/50" aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                Zona horaria: UTC -4
              </div>
            </div>
          </div>

          <!-- Disponibilidad -->
          <div class="rounded-xl border border-base-content/15 bg-base-200 p-6 transition-colors hover:border-base-content/30 hover:bg-base-300">
            <h2 class="mb-1 text-lg font-semibold text-base-content">Disponibilidad</h2>
            <p class="mb-3 text-sm text-base-content/65">Estado actual</p>
            <div class="space-y-2 text-sm">
              <div class="flex items-center gap-2.5">
                <span class="relative flex size-3">
                  <span
                    class="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-75"
                  ></span>
                  <span class="relative inline-flex size-3 rounded-full bg-success"></span>
                </span>
                <span class="font-medium text-base-content/80">Disponible para proyectos</span>
              </div>
              <p class="text-base-content/50">Suelo responder en menos de 24 horas.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export default class ContactPage {
  private readonly emailService = inject(EmailService);
  private readonly pageLoadedAt = Date.now();

  protected readonly socialLinks = socialLinks;

  private static readonly socialColors: Record<string, string> = {
    github: '#333333',
    linkedin: '#0A66C2',
    whatsapp: '#25D366',
    email: '#EA4335',
  };

  protected socialColor(id: string): string {
    return ContactPage.socialColors[id] || 'currentColor';
  }

  protected nombre = '';
  protected email = '';
  protected asunto = '';
  protected mensaje = '';
  protected honeypot = '';

  protected readonly status = signal<
    'idle' | 'sending' | 'success' | 'error' | 'rateLimit' | 'tooFast'
  >('idle');

  protected async submit(form: any): Promise<void> {
    if (form.invalid || this.honeypot) return;

    if (Date.now() - this.pageLoadedAt < 3000) {
      this.status.set('tooFast');
      setTimeout(() => this.status.set('idle'), 4000);
      return;
    }

    this.status.set('sending');

    try {
      await this.emailService.send({
        nombre: this.nombre,
        email: this.email,
        asunto: this.asunto,
        mensaje: this.mensaje,
      });
      this.status.set('success');
      this.nombre = '';
      this.email = '';
      this.asunto = '';
      this.mensaje = '';
      form.resetForm();

      setTimeout(() => {
        this.status.set('idle');
      }, 6000);
    } catch (err) {
      this.status.set(err instanceof RateLimitError ? 'rateLimit' : 'error');
      setTimeout(() => {
        this.status.set('idle');
      }, 6000);
    }
  }
}
