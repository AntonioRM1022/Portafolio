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
  price: number;
  desc: string;
}

export interface QuoteExtra {
  id: string;
  label: string;
  price: number;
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
      price: 1490,
      desc: 'Diseño mobile-first, cuenta regresiva, itinerario y mapa GPS.'
    },
    {
      id: 'premium',
      name: 'Premium Interactivo',
      price: 2290,
      desc: 'Video o música de fondo, animación de apertura y RSVP a WhatsApp.'
    },
    {
      id: 'vip',
      name: 'VIP a la Medida',
      price: 3490,
      desc: 'Diseño 100% único, pase digital con QR y mesa de regalos.'
    }
  ];

  extras: QuoteExtra[] = [
    { id: 'qr', label: 'Pases digitales con QR por invitado', price: 450, selected: false },
    { id: 'domain', label: 'Dominio propio (.com / .mx)', price: 490, selected: false },
    { id: 'gallery', label: 'Galería fotográfica interactiva', price: 350, selected: true },
    { id: 'express', label: 'Entrega express (48 hrs)', price: 400, selected: false }
  ];

  selectedId: 'natalia' | 'valeria' = 'natalia';
  isFullWidth = false;

  // Campos del cotizador
  selectedEventType = 'XV Años';
  selectedPackageId: 'esencial' | 'premium' | 'vip' = 'premium';
  guestCount = '100 - 200 invitados';
  eventDate = '';
  hostName = '';

  get activeTemplate(): XvTemplate {
    return this.templates.find(t => t.id === this.selectedId) ?? this.templates[0];
  }

  get safeUrl(): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(this.activeTemplate.url);
  }

  get activePackage(): QuotePackage {
    return this.packages.find(p => p.id === this.selectedPackageId) ?? this.packages[1];
  }

  get estimatedTotal(): number {
    const extrasSum = this.extras
      .filter(e => e.selected)
      .reduce((acc, item) => acc + item.price, 0);
    return this.activePackage.price + extrasSum;
  }

  get whatsappQuoteUrl(): string {
    const chosenExtras = this.extras
      .filter(e => e.selected)
      .map(e => e.label)
      .join(', ');

    const lines = [
      'Hola Antonio, quiero cotizar una Invitación Digital:',
      `• Tipo de evento: ${this.selectedEventType}`,
      `• Paquete: ${this.activePackage.name} ($${this.activePackage.price.toLocaleString('es-MX')} MXN)`,
      `• Plantilla de referencia: ${this.activeTemplate.name}`,
      `• Invitados estimados: ${this.guestCount}`,
      this.eventDate ? `• Fecha tentativa: ${this.eventDate}` : '',
      this.hostName ? `• Festejado(a) / Anfitrión: ${this.hostName}` : '',
      chosenExtras ? `• Extras: ${chosenExtras}` : '• Extras: Ninguno',
      `• Inversión estimada: $${this.estimatedTotal.toLocaleString('es-MX')} MXN`
    ].filter(Boolean);

    return `https://wa.me/525561380652?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  selectTemplate(id: 'natalia' | 'valeria'): void {
    this.selectedId = id;
  }

  toggleWidth(): void {
    this.isFullWidth = !this.isFullWidth;
  }
}
