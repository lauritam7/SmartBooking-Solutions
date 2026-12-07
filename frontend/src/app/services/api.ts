import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Api {
  private baseUrl = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient) { }

  login(credenciales: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/login/`, credenciales);
  }

  registrarUsuario(datos: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/usuarios/`, datos);
  }

  getUsuarios(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/usuarios/`);
  }

  getReservas(usuarioId?: number): Observable<any[]> {
    const url = usuarioId
      ? `${this.baseUrl}/reservas/?usuario=${usuarioId}`
      : `${this.baseUrl}/reservas/`;
    return this.http.get<any[]>(url);
  }

  crearReserva(reserva: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/reservas/`, reserva);
  }

  actualizarReserva(id: number, reserva: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/reservas/${id}/`, reserva);
  }

  eliminarReserva(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/reservas/${id}/`);
  }

  guardarSesion(usuario: any): void {
    localStorage.setItem('usuario_smartbooking', JSON.stringify(usuario));
  }

  obtenerUsuarioActual(): any {
    const data = localStorage.getItem('usuario_smartbooking');
    return data ? JSON.parse(data) : null;
  }

  cerrarSesion(): void {
    localStorage.removeItem('usuario_smartbooking');
  }
}