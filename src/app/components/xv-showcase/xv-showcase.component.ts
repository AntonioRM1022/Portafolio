import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

export interface XvTemplate {
  id: 'natalia' | 'valeria';
  name: string;
  subtitle: string;
  url: string;
  rawUrl: string;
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
export class XvShowcaseComponent implements OnInit {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly htmlCache = new Map<string, SafeHtml>();

  readonly templates: XvTemplate[] = [
    {
      id: 'natalia',
      name: 'Natalia · Animado (Video)',
      subtitle: 'Video de fondo + estética oscura',
      url: '/demos/xv/natalia.html',
      rawUrl: '/demos/xv/natalia.txt',
      accent: '#E85D9A'
    },
    {
      id: 'valeria',
      name: 'Valeria · Estático (Floral)',
      subtitle: 'Acuarela marfil + pase digital',
      url: '/demos/xv/valeria.html',
      rawUrl: '/demos/xv/valeria.txt',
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
  isSwitchingDemo = true;
  safeHtml: SafeHtml = '';

  ngOnInit(): void {
    void this.loadTemplate(this.selectedId);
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
    this.selectedId = id;
    void this.loadTemplate(id);
  }

  private async loadTemplate(id: 'natalia' | 'valeria'): Promise<void> {
    this.isSwitchingDemo = true;
    const tpl = this.templates.find(t => t.id === id) ?? this.templates[0];

    const cached = this.htmlCache.get(id);
    if (cached) {
      this.safeHtml = cached;
      return;
    }

    try {
      const res = await fetch(tpl.rawUrl);
      let html = await res.text();
      if (!html.includes('<base ')) {
        html = html.replace('<head>', '<head><base href="/demos/xv/">');
      }
      const customScrollbarCss = `<style>
        html { scrollbar-width: thin; scrollbar-color: rgba(161, 119, 180, 0.5) transparent; }
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(161, 119, 180, 0.45); border-radius: 999px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(161, 119, 180, 0.8); }
      </style>`;
      html = html.replace('</head>', `${customScrollbarCss}</head>`);
      const trusted = this.sanitizer.bypassSecurityTrustHtml(html);
      this.htmlCache.set(id, trusted);
      if (this.selectedId === id) {
        this.safeHtml = trusted;
      }
    } catch {
      this.isSwitchingDemo = false;
    }
  }

  onIframeLoad(): void {
    if (this.safeHtml) {
      setTimeout(() => {
        this.isSwitchingDemo = false;
      }, 100);
    }
  }

  toggleWidth(): void {
    this.isFullWidth = !this.isFullWidth;
  }
}
