import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit {
  activeSection = '';
  isScrolled = false;
  isExpanded = false;
  isMobileMenuOpen = false;

  ngOnInit(): void {
    this.updateScrollState();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.updateScrollState();
  }

  toggleExpand(): void {
    if (this.isScrolled) {
      this.isExpanded = !this.isExpanded;
    } else {
      this.isMobileMenuOpen = !this.isMobileMenuOpen;
    }
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMenus(): void {
    this.isExpanded = false;
    this.isMobileMenuOpen = false;
  }

  private updateScrollState(): void {
    const scrollY = window.scrollY;
    this.isScrolled = scrollY > 140;
    if (!this.isScrolled) {
      this.isExpanded = false;
    }

    const sections = ['sobre-mi', 'metodologia', 'soluciones', 'contacto'];
    const scrollPosition = scrollY + 150;

    for (const sectionId of sections) {
      const el = document.getElementById(sectionId);
      if (el) {
        const top = el.offsetTop;
        const height = el.offsetHeight;
        if (scrollPosition >= top && scrollPosition < top + height) {
          this.activeSection = sectionId;
          return;
        }
      }
    }

    if (scrollY < 250) {
      this.activeSection = '';
    }
  }
}
