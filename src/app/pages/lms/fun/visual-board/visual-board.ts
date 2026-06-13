import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './visual-board.html',
  styleUrl: './visual-board.css'
})
export class VisualBoard {

  notes: string[] = [];
  newNote = '';

  addNote() {
    if (!this.newNote.trim()) return;
    this.notes.push(this.newNote);
    this.newNote = '';
  }

  remove(index: number) {
    this.notes.splice(index, 1);
  }
}

