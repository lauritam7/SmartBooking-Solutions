import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Api } from '../../services/api';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  standalone: false
})
export class Login {
  credenciales = { username: '', password: '' };
  error = '';

  constructor(private apiService: Api, private router: Router) {}

  ingresar(): void {
    this.error = '';
    this.apiService.login(this.credenciales).subscribe({
      next: (usuario) => {
        this.apiService.guardarSesion(usuario);
        this.router.navigate(['/reservas']);
      },
      error: () => {
        this.error = 'Usuario o contraseña incorrectos.';
      }
    });
  }
}