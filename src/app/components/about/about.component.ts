import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  profileImage = 'assets/perfil-executive.webp';

  readonly marqueeRow1 = [
    'Angular',
    'TypeScript',
    'Python',
    'FastAPI',
    'Flutter',
    'Node.js'
  ];

  readonly marqueeRow2 = [
    'Docker',
    'OpenAI & Gemini',
    'AWS S3',
    'PostgreSQL',
    'Playwright',
    'Git'
  ];

  onImageError(event: Event): void {
    const target = event.target as HTMLImageElement;
    target.src = 'assets/images/profile-placeholder.svg';
  }
}
