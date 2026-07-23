import { Component } from '@angular/core';
import { AvailabilityBadge } from '../../components/availability-badge/availability-badge';
import { HomeHero } from '../../components/home-hero/home-hero';
import { HomeCta } from '../../components/home-cta/home-cta';
import { PrincipalStack } from '../../components/principal-stack/principal-stack';
import { ProyectosSlider } from '../../components/proyectos-slider/proyectos-slider';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [AvailabilityBadge, HomeHero, HomeCta, PrincipalStack, ProyectosSlider],
  templateUrl: './home.html',
})
export default class HomePage {}
