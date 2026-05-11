import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-container">
      <div class="glass-panel auth-box">
        <h2>Welcome Back</h2>
        <p class="subtitle">Sign in to your account</p>
        
        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
            <input type="text" class="form-control" [(ngModel)]="credentials.username" name="username" placeholder="Username" required>
          </div>
          <div class="form-group">
            <input type="password" class="form-control" [(ngModel)]="credentials.password" name="password" placeholder="Password" required>
          </div>
          <button type="submit" class="btn btn-block">Sign In</button>
        </form>
        
        <div class="auth-links">
          <p>Don't have an account? <a routerLink="/register">Sign up</a></p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-container { display: flex; justify-content: center; align-items: center; height: 80vh; }
    .auth-box { width: 100%; max-width: 400px; padding: 40px; text-align: center; }
    .subtitle { color: var(--text-muted); margin-bottom: 30px; }
    .btn-block { width: 100%; padding: 12px; margin-top: 10px; }
    .auth-links { margin-top: 20px; color: var(--text-muted); }
    .auth-links a { color: var(--primary); text-decoration: none; }
  `]
})
export class LoginComponent {
  credentials = { username: '', password: '' };

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    this.authService.login(this.credentials).subscribe({
      next: (res: any) => {
        if (res.role === 'ADMIN') {
          this.router.navigate(['/admin']);
        } else {
          this.router.navigate(['/user']);
        }
      },
      error: (err: any) => alert('Login failed')
    });
  }
}
