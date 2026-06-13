import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Auth } from '@angular/fire/auth';
import { Firestore, doc, getDoc } from '@angular/fire/firestore';

@Component({
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile implements OnInit {

  name = '';

  constructor(
    private auth: Auth,
    private firestore: Firestore
  ) {}

  async ngOnInit() {
    const user = this.auth.currentUser;
    if (!user) return;

    const ref = doc(this.firestore, 'users', user.uid);
    const snap = await getDoc(ref);

    if (snap.exists()) {
      this.name = snap.data()['name'];
    }
  }
}

