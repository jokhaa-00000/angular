import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Physician } from './data';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'physics', component: Physician },
];
