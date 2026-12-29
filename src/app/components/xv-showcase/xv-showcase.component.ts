import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

export interface XvTemplate {
  id: 'natalia' | 'valeria';
  name: string;
  subtitle: string;
  url: string;
  accent: string;
}

@Component({
  selector: 'app-xv-showcase',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './xv-showcase.component.html',
  styleUrl: './xv-showcase.component.scss'
})
export class XvShowcaseComponent {
  private readonly sanitizer = inject(DomSanitizer);

  readonly templates: XvTemplate[] = [
    {
      id: 'natalia',
      name: 'Natalia · Editorial Nocturno',
      subtitle: 'Video de fondo + estética oscura',
      url: 'demos/xv/index.html',
      accent: '#E85D9A'
    },
    {
      id: 'valeria',
      name: 'Valeria · Botánico Floral',
      subtitle: 'Acuarela marfil + pase digital',
      url: 'demos/xv/valeria.html',
      accent: '#CFA0AC'
    }
  ];

  selectedId: 'natalia' | 'valeria' = 'natalia';
  isFullWidth = false;

  get activeTemplate(): XvTemplate {
    return this.templates.find(t => t.id === this.selectedId) ?? this.templates[0];
  }

  get safeUrl(): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(this.activeTemplate.url);
  }

  selectTemplate(id: 'natalia' | 'valeria'): void {
    this.selectedId = id;
  }

  toggleWidth(): void {
    this.isFullWidth = !this.isFullWidth;
  }
}
