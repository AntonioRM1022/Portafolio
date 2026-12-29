import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface SkillItem {
  name: string;
  description: string;
  badge: string;
  color: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: 'code' | 'desktop' | 'database' | 'tools';
  skills: SkillItem[];
}

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent {
  partnerImage = 'assets/images/4nucleos-placeholder.svg';
  isPartnerModalOpen = false;
  selectedCategoryId: string | null = null;

  readonly skillCategories: SkillCategory[] = [
    {
      id: 'languages',
      title: 'Lenguajes de Programación',
      icon: 'code',
      skills: [
        { name: 'Python', description: 'APIs de alto rendimiento, automatización, scraping e IA.', badge: 'PY', color: '#3776AB' },
        { name: 'TypeScript', description: 'Tipado estricto en aplicaciones web empresariales.', badge: 'TS', color: '#3178C6' },
        { name: 'Dart & Kotlin', description: 'Desarrollo móvil multiplataforma y Android nativo.', badge: 'DK', color: '#0175C2' }
      ]
    },
    {
      id: 'frontend',
      title: 'Frontend & Móvil',
      icon: 'desktop',
      skills: [
        { name: 'Angular 17+', description: 'Arquitecturas Standalone, SSR y portales B2B.', badge: 'NG', color: '#DD0031' },
        { name: 'Flutter', description: 'Apps iOS/Android fluidas con Material Design 3.', badge: 'FL', color: '#02569B' },
        { name: 'React & Tailwind', description: 'Dashboards geoespaciales e interfaces modernas.', badge: 'RC', color: '#0EA5E9' }
      ]
    },
    {
      id: 'backend',
      title: 'Backend & IA',
      icon: 'database',
      skills: [
        { name: 'FastAPI & Node.js', description: 'Microservicios escalables, ETLs y APIs REST.', badge: 'FA', color: '#009688' },
        { name: 'OpenAI & Gemini', description: 'Agentes, visión computacional y flujos con LLMs.', badge: 'AI', color: '#A177B4' },
        { name: 'PostgreSQL & SQLite', description: 'Modelado relacional, PostGIS y persistencia.', badge: 'DB', color: '#336791' }
      ]
    },
    {
      id: 'tools',
      title: 'Cloud & Herramientas',
      icon: 'tools',
      skills: [
        { name: 'Docker & AWS S3', description: 'Contenedores, URLs prefirmadas y despliegue cloud.', badge: 'DK', color: '#2496ED' },
        { name: 'Playwright & WAHA', description: 'Bots desatendidos y automatización en WhatsApp.', badge: 'PW', color: '#2EAD33' },
        { name: 'Git & Figma', description: 'Control de versiones y prototipado UI/UX.', badge: 'GF', color: '#F24E1E' }
      ]
    }
  ];

  get activeCategory(): SkillCategory | undefined {
    return this.skillCategories.find(c => c.id === this.selectedCategoryId);
  }

  selectCategory(id: string): void {
    this.selectedCategoryId = id;
  }

  clearCategory(): void {
    this.selectedCategoryId = null;
  }

  openPartnerModal(): void {
    this.isPartnerModalOpen = true;
    document.body.style.overflow = 'hidden';
  }

  closePartnerModal(): void {
    this.isPartnerModalOpen = false;
    document.body.style.overflow = '';
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.isPartnerModalOpen) {
      this.closePartnerModal();
    }
  }
}
