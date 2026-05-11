import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-container">
      <div class="glass-panel auth-box">
        <h2>Create Account</h2>
        <p class="subtitle">Join our exclusive platform</p>
        
        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
            <input type="text" class="form-control" [(ngModel)]="user.username" name="username" placeholder="Username" required>
          </div>
          <div class="form-group">
            <input type="password" class="form-control" [(ngModel)]="user.password" name="password" placeholder="Password" required>
          </div>
          <div class="form-group">
            <select class="form-control" [(ngModel)]="user.role" name="role">
              <option value="USER">User</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>
          <button type="submit" class="btn btn-block">Register</button>
        </form>
        
        <div class="auth-links">
          <p>Already have an account? <a routerLink="/login">Sign in</a></p>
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
    select.form-control { background-color: var(--bg-card); color: white; }
    select.form-control option { background-color: var(--bg-dark); }
  `]
})
export class RegisterComponent {
  user = { username: '', password: '', role: 'USER' };

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    this.authService.register(this.user).subscribe({
      next: () => {
        alert('Registration successful! Please login.');
        this.router.navigate(['/login']);
      },
      error: (err: any) => alert('Registration failed')
    });
  }
}
