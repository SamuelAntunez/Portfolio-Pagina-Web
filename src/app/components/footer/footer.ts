import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly currentYear = new Date().getFullYear();

  protected readonly links = [
    { path: '/', label: 'Inicio' },
    { path: '/sobre-mi', label: 'Sobre mí' },
    { path: '/portafolio', label: 'Portafolio' },
    { path: '/formacion', label: 'Formación' },
    { path: '/experiencia', label: 'Experiencia' },
    { path: '/contacto', label: 'Contacto' },
  ] as const;
}
