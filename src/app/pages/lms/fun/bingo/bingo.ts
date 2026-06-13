import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bingo.html',
  styleUrl: './bingo.css'
})
export class Bingo {

  numbers: { value: number; selected: boolean }[] = [];
  win = false;

  constructor() {
    this.generate();
  }

  generate() {
    const shuffled = Array.from({ length: 75 }, (_, i) => i + 1)
      .sort(() => Math.random() - 0.5)
      .slice(0, 25);

    this.numbers = shuffled.map(n => ({
      value: n,
      selected: false
    }));

    this.win = false;
  }

  toggle(cell: any) {
    cell.selected = !cell.selected;
    this.checkWin();
  }

  checkWin() {
    const grid = [];
    for (let i = 0; i < 5; i++) {
      grid.push(this.numbers.slice(i * 5, i * 5 + 5));
    }

    
    for (let row of grid) {
      if (row.every(c => c.selected)) {
        this.win = true;
        return;
      }
    }

    
    for (let col = 0; col < 5; col++) {
      if (grid.every(row => row[col].selected)) {
        this.win = true;
        return;
      }
    }

    
    if (grid.every((row, i) => row[i].selected)) {
      this.win = true;
      return;
    }

    if (grid.every((row, i) => row[4 - i].selected)) {
      this.win = true;
      return;
    }
  }

  reset() {
    this.generate();
  }
}


