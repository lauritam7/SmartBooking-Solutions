import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Api } from '../../services/api';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  standalone: false
})
export class Navbar {
  constructor(public apiService: Api, private router: Router) {}

  salir(): void {
    this.apiService.cerrarSesion();
    this.router.navigate(['/login']);
  }
}