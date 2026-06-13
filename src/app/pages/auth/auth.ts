import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth';
import { setTheme } from '../../shared/theme';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './auth.html',
  styleUrl: './auth.css'
})
export class Auth {

  
  loginEmail = '';
  loginPassword = '';

  
  name = '';
  registerEmail = '';
  registerPassword = '';

  theme = 'pink';

constructor(
  private auth: AuthService,
  private router: Router
) {
  const savedTheme = localStorage.getItem('theme');

  
  this.theme = savedTheme ? savedTheme : 'pink';

  this.applyTheme();
}


  
  applyTheme() {
    setTheme(this.theme);

    
    localStorage.setItem('theme', this.theme);
  }

  
  login() {
    this.auth.login(this.loginEmail, this.loginPassword)
      .then(() => {
        this.applyTheme();
        document.title = 'LifeManagementSystem';
        this.router.navigate(['/lms']);
      })
      .catch(err => alert(err.message));
  }

  
  async register() {
    try {
      await this.auth.register(
        this.registerEmail,
        this.registerPassword,
        this.name,
        this.theme
      );

      alert('Registracija je uspješno izvršena.');

      
      this.name = '';
      this.registerEmail = '';
      this.registerPassword = '';

    } catch (err: any) {
      alert(err.message);
    }
  }
}





