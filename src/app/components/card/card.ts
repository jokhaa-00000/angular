import { Component, input } from '@angular/core';
import { Physician } from '../../data';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  item = input<Physician>();
  addToFav(): void {
    localStorage.setItem('favPhysician', JSON.stringify(this.item()));
  }
}
