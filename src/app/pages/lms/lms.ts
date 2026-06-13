import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Header } from '../../shared/header/header';
import { LmsNavbar } from '../../shared/lms-navbar/lms-navbar';

@Component({
  standalone: true,
  imports: [
    RouterOutlet,
    Header,
    LmsNavbar
  ],
  templateUrl: './lms.html',
  styleUrl: './lms.css'
})
export class Lms {
  constructor() {
    document.title = 'LifeManagementSystem';
  }
}
