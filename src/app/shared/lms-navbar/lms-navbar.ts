import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/auth';

@Component({
  selector: 'app-lms-navbar',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './lms-navbar.html',
  styleUrl: './lms-navbar.css'
})
export class LmsNavbar {

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  logout() {
    this.auth.logout().then(() => {
      document.title = 'MojProjekat';
      this.router.navigate(['/']);
    });
  }
}

