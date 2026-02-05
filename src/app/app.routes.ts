import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Physicians } from './components/physicians/physicians';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'physicians', component: Physicians },
];
