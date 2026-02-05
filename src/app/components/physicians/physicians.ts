import { Component } from '@angular/core';
import { Physician } from '../../data';
import { Card } from '../card/card';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-physicians',
  imports: [Card, FormsModule],
  templateUrl: './physicians.html',
  styleUrl: './physicians.css',
})
export class Physicians {
  phisicians: Physician[] = [
    {
      fullName: 'Albert Einstein',
      img: 'https://hips.hearstapps.com/hmg-prod/images/albert-einstein-sticks-out-his-tongue-when-asked-by-news-photo-1681316749.jpg?crop=1.00xw:0.956xh;0,0.0437xh&resize=980:*',
      formula: 'E = mc²',
    },
    {
      fullName: 'Isaac Newton',
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjYhWOY1noEl7mgDfWv1czCVNP3IgzIkbxAQ&s',
      formula: 'F=ma',
    },
    {
      fullName: 'Galileo Galilei',
      img: 'https://tse4.mm.bing.net/th/id/OIP.r9ekDiFSZzLQjvn3164A7AHaGH?rs=1&pid=ImgDetMain&o=7&rm=3',
      formula: ' \(d=\frac{1}{2}at^{2}\)',
    },
    {
      fullName: 'Steve Hawking',
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1yIn1nZSeORIzkjVNPe5XCv9X_92a8cs4Jg&s',
      formula: ' \(T_{H}=\frac{\hbar c^{3}}{8\pi GMk_{B}}\)',
    },
    {
      fullName: 'Robert Oppenheimer',
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOOPsJd5lpGYug7N9zgK97o0_-LH8_NyXIKg&s',
      formula: 'H * psi = E *',
    },
    {
      fullName: 'Max Planck',
      img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Max_Planck_1878.GIF/250px-Max_Planck_1878.GIF',
      formula: '\(E=h\nu \)',
    },
  ];
  displayPhysicians: Physician[] = this.phisicians;
  searchWord: string = '';
  searchFilter(): void {
    this.displayPhysicians = this.phisicians.filter((physician) =>
      physician.fullName.toLowerCase().includes(this.searchWord.toLowerCase()),
    );
  }
}
