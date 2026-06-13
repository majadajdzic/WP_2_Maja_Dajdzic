import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  Firestore,
  collection,
  query,
  where,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from '@angular/fire/firestore';
import { AuthService } from '../../../core/auth';
import Chart from 'chart.js/auto';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './statistics.html',
  styleUrl: './statistics.css'
})
export class Statistics implements OnInit {

  email = '';
  selectedTracker = '';

  records: any[] = [];
  loading = false;

  editId: string | null = null;
  editValue: any = '';

  trackers = [
    'Sleep tracker',
    'Study planner',
    'Task planner',
    'Meal planner',
    'Water intake',
    'Finance tracker',
    'Mood tracker',
    'Fitness planner'
  ];

  chart: any;

  constructor(
    private firestore: Firestore,
    private auth: AuthService
  ) {}

  async ngOnInit() {
    const user = this.auth.getCurrentUser();
    if (user?.email) {
      this.email = user.email;
    }
  }

  async loadData() {
  const user = this.auth.getCurrentUser();
  if (!user || !this.selectedTracker) return;

  this.loading = true;
  this.records = [];

  if (this.chart) {
    this.chart.destroy();
    this.chart = null;
  }

  const q = query(
    collection(this.firestore, 'trackers'),
    where('uid', '==', user.uid),
    where('trackerType', '==', this.selectedTracker)
  );

  const snap = await getDocs(q);

  this.records = snap.docs.map(d => ({
    id: d.id,
    ...d.data()
  }));

  this.loading = false;

  if (this.records.length) {
    this.renderChart();
  }
}


  async deleteRecord(id: string) {
    await deleteDoc(doc(this.firestore, 'trackers', id));
    this.loadData();
  }

  startEdit(record: any) {
    this.editId = record.id;
    this.editValue = record.value;
  }

  async saveEdit(record: any) {
    await updateDoc(
      doc(this.firestore, 'trackers', record.id),
      { value: this.editValue }
    );
    this.editId = null;
    this.loadData();
  }

  renderChart() {
  if (this.chart) {
    this.chart.destroy();
  }

  const theme = getComputedStyle(document.documentElement)
    .getPropertyValue('--theme-color') || 'pink';

  
  if (['Mood tracker', 'Fitness planner'].includes(this.selectedTracker)) {

    
    const counts: any = {};
    this.records.forEach(r => {
      counts[r.value] = (counts[r.value] || 0) + 1;
    });

    const labels = Object.keys(counts);
    const data = Object.values(counts);

    this.chart = new Chart('chart', {
      type: 'pie',
      data: {
        labels,
        datasets: [{
          data,
          backgroundColor: [
            '#ff6384',
            '#36a2eb',
            '#ffce56',
            '#4bc0c0'
          ]
        }]
      }
    });

    return;
  }

  
  const labels = this.records.map(r => r.date);
  const data = this.records.map(r => r.value);

  let type: any = 'bar';

  if (['Sleep tracker', 'Study planner', 'Water intake'].includes(this.selectedTracker)) {
    type = 'line';
  }

  this.chart = new Chart('chart', {
    type,
    data: {
      labels,
      datasets: [{
        label: this.selectedTracker,
        data,
        backgroundColor: type === 'bar' ? theme : 'transparent',
        borderColor: theme,
        borderWidth: 3,
        fill: false
      }]
    },
    options: {
      responsive: true
    }
  });
}

}

