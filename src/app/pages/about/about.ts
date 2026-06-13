import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {
  schedule = [
    { course: 'Web programiranje', day: 'Ponedjeljak', time: '17:00 – 19:00' },
    { course: 'Programiranje u Javi', day: 'Utorak', time: '18:00 – 20:00' },
    { course: 'Projektni menadžment', day: 'Srijeda', time: '17:00 – 19:00' },
    { course: 'Elektronska trgovina', day: 'Četvrtak', time: '18:00 – 20:00' },
    { course: 'Web dizajn', day: 'Petak', time: '16:00 – 18:00' },
    { course: 'Uvod u analizu podataka', day: 'Subota', time: '10:00 – 12:00' }
  ];
}

