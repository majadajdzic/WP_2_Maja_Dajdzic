import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, addDoc } from '@angular/fire/firestore';
import { AuthService } from '../../../core/auth';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './trackers.html',
  styleUrl: './trackers.css'
})
export class Trackers {

  trackers = [
    'Task planner',
    'Study planner',
    'Sleep tracker',
    'Water intake',
    'Meal planner',
    'Mood tracker',
    'Fitness planner',
    'Finance tracker'
  ];

  activeTracker: string | null = null;

  date = '';

  
  numberValue: number | null = null;
  selectValue = '';

  
  fitnessOptions = ['Cardio', 'Strength', 'Yoga', 'Stretching'];
  moodOptions = ['Happy', 'Sad', 'Stressed', 'Motivated'];

  constructor(
    private firestore: Firestore,
    private auth: AuthService
  ) {}

  openTracker(name: string) {
    this.activeTracker = name;
    this.date = '';
    this.numberValue = null;
    this.selectValue = '';
  }

  isNumberTracker(): boolean {
    return !['Mood tracker', 'Fitness planner'].includes(this.activeTracker ?? '');
  }

  async save() {
    const user = this.auth.getCurrentUser();
    if (!user) {
      alert('Niste prijavljeni. Molim prijavite se prvo.');
      return;
    }

    if (!this.date) {
      alert('Odaberite datum prije nastavka.');
      return;
    }

    if (this.isNumberTracker() && this.numberValue === null) {
      alert('Unesite vrijednost za odabrani tracker.');
      return;
    }

    if (!this.isNumberTracker() && !this.selectValue) {
      alert('Molim odaberite jednu opciju.');
      return;
    }

    await addDoc(collection(this.firestore, 'trackers'), {
      uid: user.uid,
      trackerType: this.activeTracker,
      date: this.date,
      value: this.isNumberTracker() ? this.numberValue : this.selectValue,
      createdAt: new Date()
    });

    
    this.activeTracker = null;

    alert('Podaci su uspješno sačuvani.');
  }

  cancel() {
    this.activeTracker = null;
  }
}


