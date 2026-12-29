import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { XvShowcaseComponent } from './components/xv-showcase/xv-showcase.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'invitaciones', component: XvShowcaseComponent },
  { path: '**', redirectTo: '' }
];
