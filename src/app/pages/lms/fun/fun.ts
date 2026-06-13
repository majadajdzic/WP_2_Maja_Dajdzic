import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './fun.html',
  styleUrl: './fun.css'
})
export class Fun {}
