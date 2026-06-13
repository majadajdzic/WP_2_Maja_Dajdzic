import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

import { Navbar } from './shared/navbar/navbar';
import { Header } from './shared/header/header';
import { setTheme } from './shared/theme';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    Navbar,
    Header
  ],
  templateUrl: './app.html'
})
export class AppComponent implements OnInit {

  constructor(public router: Router) {
    const savedTheme = localStorage.getItem('theme') || 'pink';
    setTheme(savedTheme);
  }

  ngOnInit() {
    const savedTheme = localStorage.getItem('theme') || 'pink';
    setTheme(savedTheme);
  }

  isLms(): boolean {
    return this.router.url.startsWith('/lms');
  }
}
