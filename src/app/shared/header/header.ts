import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { setTheme, themes as availableThemes } from '../theme';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  theme = localStorage.getItem('theme') || 'pink';
  themesList = availableThemes;

  changeTheme(choice: string) {
    this.theme = choice;
    setTheme(choice);
    localStorage.setItem('theme', choice);
  }
}
