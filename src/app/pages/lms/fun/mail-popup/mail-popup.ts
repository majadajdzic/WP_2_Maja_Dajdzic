import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  selector: 'app-mail-popup',
  templateUrl: './mail-popup.html',
  styleUrl: './mail-popup.css'
})
export class MailPopup {
  email = '';

  @Output() sendMail = new EventEmitter<string>();
  @Output() cancel = new EventEmitter<void>();

  send() {
    this.sendMail.emit(this.email);
  }

  close() {
    this.cancel.emit();
  }
}

