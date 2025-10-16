import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-login',
  templateUrl: './login.page.html',
  imports: [IonicModule, FormsModule, CommonModule],
})
export class LoginPage {
  username = '';
  password = '';
  errorMessage = '';

  constructor(private router: Router) {}

  login() {
    if (this.username === 'petugas' && this.password === '1234') {
      this.router.navigateByUrl('/dashboard');
    } else {
      this.errorMessage = 'Username atau password salah!';
    }
  }
}
