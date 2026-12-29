import { Component } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { HeroComponent } from '../hero/hero.component';
import { AboutComponent } from '../about/about.component';
import { MethodologyComponent } from '../methodology/methodology.component';
import { SolutionsComponent } from '../solutions/solutions.component';
import { ContactComponent } from '../contact/contact.component';
import { WhatsappFabComponent } from '../whatsapp-fab/whatsapp-fab.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    MethodologyComponent,
    SolutionsComponent,
    ContactComponent,
    WhatsappFabComponent
  ],
  template: `
    <app-navbar></app-navbar>

    <main>
      <app-hero></app-hero>
      <app-about></app-about>
      <app-methodology></app-methodology>
      <app-solutions></app-solutions>
      <app-contact></app-contact>
    </main>

    <app-whatsapp-fab></app-whatsapp-fab>
  `
})
export class HomeComponent {}
