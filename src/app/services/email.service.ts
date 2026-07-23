import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { environment } from '../../environments/environment';

export interface EmailData {
  nombre: string;
  email: string;
  asunto: string;
  mensaje: string;
}

@Injectable({ providedIn: 'root' })
export class EmailService {
  private readonly isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  async send(data: EmailData): Promise<void> {
    if (!this.isBrowser) return;

    const emailjs = await import('@emailjs/browser');

    const response = await emailjs.default.send(
      environment.emailjs.serviceId,
      environment.emailjs.templateId,
      {
        name: data.nombre,
        email: data.email,
        asunto: data.asunto,
        mensaje: data.mensaje,
        timestamp: new Date().toISOString(),
      },
      {
        publicKey: environment.emailjs.publicKey,
        limitRate: {
          id: data.email,
          throttle: 60000,
        },
      },
    );

    if (response.status === 429) {
      throw new RateLimitError();
    }
  }
}

export class RateLimitError extends Error {
  constructor() {
    super('Rate limit exceeded');
    this.name = 'RateLimitError';
  }
}
