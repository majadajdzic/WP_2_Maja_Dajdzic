import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css'
})
export class Tasks {

  courses: string[] = [
    'Planiranje i analiza poslovanja',
    'Direktni marketing',
    'Web dizajn',
    'Projektni menadzment',
    'Uvod u analizu podataka',
    'Vodenje sajmova i dogadaja',
    'E-usluge',
    'Primjena upravljačkog računovodstva',
    'Istrazivanje trzista',
    'Razvoj mobilnih aplikacija',
    'Sigurnost elektronskog poslovanja',
    'Berzansko poslovanje',
    'Revizija i sistem interne kontrole',
    'Menadzment informatickih projekata',
    'Poduzetnistvo',
    'KIRIS',
    'Video produkcija',
    'Programiranje u Javi',
    'Tehnologije i sistemi za podrsku korisnicima',
    'Drustvene mreze',
    'Web programiranje',
    'Elektronska trgovina',
    'Publicitet i sponzorstvo',
    'Medunarodne poslovne finansije'
  ];
}

