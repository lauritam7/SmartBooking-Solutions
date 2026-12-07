import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Api } from '../../services/api';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.html',
  standalone: false
})
export class Registro {
  nuevoUsuario = {
    username: '',
    email: '',
    first_name: '',
    last_name: '',
    telefono: '',
    password: '',
    rol: 'CLIENTE'
  };
  error = '';

  constructor(private apiService: Api, private router: Router) {}

  registrar(): void {
    this.error = '';
    this.apiService.registrarUsuario(this.nuevoUsuario).subscribe({
      next: () => {
        alert('Usuario registrado correctamente. Ya podés iniciar sesión.');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.error = 'Error al registrar. Verificá que el usuario no exista.';
        console.error(err);
      }
    });
  }
}