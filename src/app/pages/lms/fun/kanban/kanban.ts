import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './kanban.html',
  styleUrl: './kanban.css'
})
export class Kanban {

  newTask = '';

  todo: string[] = [];
  progress: string[] = [];
  done: string[] = [];

  addTask() {
    if (!this.newTask.trim()) return;
    this.todo.push(this.newTask);
    this.newTask = '';
  }

  move(task: string, from: string[], to: string[]) {
    const index = from.indexOf(task);
    if (index === -1) return;
    from.splice(index, 1);
    to.push(task);
  }
}


