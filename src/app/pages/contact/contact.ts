import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  name = '';
  email = '';
  message = '';
  submitted = false;

  sendMessage() {
    if (!this.name || !this.email || !this.message) {
      alert('Molimo popunite sva polja prije slanja.');
      return;
    }

    this.submitted = true;
    setTimeout(() => {
      alert('Poruka je poslana! Hvala što ste nas kontaktirali.');
      this.name = '';
      this.email = '';
      this.message = '';
      this.submitted = false;
    }, 400);
  }
}

