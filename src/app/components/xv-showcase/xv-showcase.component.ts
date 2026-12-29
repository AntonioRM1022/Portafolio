import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

export interface XvTemplate {
  id: 'natalia' | 'valeria';
  name: string;
  subtitle: string;
  url: string;
  accent: string;
}

export interface QuotePackage {
  id: 'esencial' | 'premium' | 'vip';
  name: string;
  desc: string;
}

export interface QuoteExtra {
  id: string;
  label: string;
  selected: boolean;
}

@Component({
  selector: 'app-xv-showcase',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './xv-showcase.component.html',
  styleUrl: './xv-showcase.component.scss'
})
export class XvShowcaseComponent {
  private readonly sanitizer = inject(DomSanitizer);

  readonly templates: XvTemplate[] = [
    {
      id: 'natalia',
      name: 'Natalia · Animado (Video)',
      subtitle: 'Video de fondo + estética oscura',
      url: '/demos/xv/natalia.html',
      accent: '#E85D9A'
    },
    {
      id: 'valeria',
      name: 'Valeria · Estático (Floral)',
      subtitle: 'Acuarela marfil + pase digital',
      url: '/demos/xv/valeria.html',
      accent: '#CFA0AC'
    }
  ];

  readonly eventTypes: string[] = [
    'XV Años',
    'Boda',
    'Bautizo / Primera Comunión',
    'Cumpleaños / Aniversario',
    'Evento Corporativo'
  ];

  readonly packages: QuotePackage[] = [
    {
      id: 'esencial',
      name: 'Esencial Editorial',
      desc: 'Diseño mobile-first, cuenta regresiva, itinerario y mapa GPS.'
    },
    {
      id: 'premium',
      name: 'Premium Interactivo',
      desc: 'Video o música de fondo, animación de apertura y RSVP a WhatsApp.'
    },
    {
      id: 'vip',
      name: 'VIP a la Medida',
      desc: 'Diseño 100% único, pase digital con QR y mesa de regalos.'
    }
  ];

  extras: QuoteExtra[] = [
    { id: 'qr', label: 'Pases digitales con QR por invitado', selected: false },
    { id: 'domain', label: 'Dominio propio (.com / .mx)', selected: false },
    { id: 'gallery', label: 'Galería fotográfica interactiva', selected: true },
    { id: 'express', label: 'Entrega express (48 hrs)', selected: false }
  ];

  selectedId: 'natalia' | 'valeria' = 'natalia';
  isFullWidth = false;
  isSwitchingDemo = false;
  safeUrl: SafeResourceUrl;

  constructor() {
    this.safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.templates[0].url);
  }

  // Campos del cotizador
  selectedEventType = 'XV Años';
  selectedPackageId: 'esencial' | 'premium' | 'vip' = 'premium';
  guestCount = '100 - 200 invitados';
  eventDate = '';
  hostName = '';

  get activeTemplate(): XvTemplate {
    return this.templates.find(t => t.id === this.selectedId) ?? this.templates[0];
  }

  get activePackage(): QuotePackage {
    return this.packages.find(p => p.id === this.selectedPackageId) ?? this.packages[1];
  }

  get whatsappQuoteUrl(): string {
    const chosenExtras = this.extras
      .filter(e => e.selected)
      .map(e => e.label)
      .join(', ');

    const lines = [
      'Hola Antonio, quiero cotizar una Invitación Digital:',
      `• Tipo de evento: ${this.selectedEventType}`,
      `• Paquete: ${this.activePackage.name}`,
      `• Plantilla de referencia: ${this.activeTemplate.name}`,
      `• Invitados estimados: ${this.guestCount}`,
      this.eventDate ? `• Fecha tentativa: ${this.eventDate}` : '',
      this.hostName ? `• Festejado(a) / Anfitrión: ${this.hostName}` : '',
      chosenExtras ? `• Extras: ${chosenExtras}` : '• Extras: Ninguno'
    ].filter(Boolean);

    return `https://wa.me/525561380652?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  selectTemplate(id: 'natalia' | 'valeria'): void {
    if (this.selectedId === id) {
      return;
    }
    this.isSwitchingDemo = true;
    setTimeout(() => {
      this.selectedId = id;
      this.safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.activeTemplate.url);
    }, 180);
  }

  onIframeLoad(): void {
    setTimeout(() => {
      this.isSwitchingDemo = false;
    }, 120);
  }

  toggleWidth(): void {
    this.isFullWidth = !this.isFullWidth;
  }
}
