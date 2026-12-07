import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Api } from '../../services/api';

@Component({
  selector: 'app-reservas',
  templateUrl: './reservas.html',
  standalone: false
})
export class Reservas implements OnInit {
  usuarioActual: any;
  reservas: any[] = [];
  editandoId: number | null = null;
  mensajeError = '';

  formulario: any = {
    fecha: '',
    hora_inicio: '',
    hora_fin: '',
    cantidad_personas: 1,
    estado: 'CONFIRMADA',
    observaciones: ''
  };

  constructor(
    private apiService: Api,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.usuarioActual = this.apiService.obtenerUsuarioActual();
    this.cargarReservas();
  }

  cargarReservas(): void {
    const idFiltro = this.usuarioActual.rol === 'ADMIN' ? undefined : this.usuarioActual.id;
    this.apiService.getReservas(idFiltro).subscribe({
      next: (data) => {
        this.reservas = data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error cargando reservas', err)
    });
  }

  guardarReserva(): void {
    this.mensajeError = '';
    const payload = {
      ...this.formulario,
      usuario: this.editandoId ? this.formulario.usuario : this.usuarioActual.id
    };

    if (this.editandoId) {
      this.apiService.actualizarReserva(this.editandoId, payload).subscribe({
        next: () => {
          this.resetearFormulario();
          this.cargarReservas();
        },
        error: (err) => this.manejarError(err)
      });
    } else {
      this.apiService.crearReserva(payload).subscribe({
        next: () => {
          this.resetearFormulario();
          this.cargarReservas();
        },
        error: (err) => this.manejarError(err)
      });
    }
  }

  editar(reserva: any): void {
    this.editandoId = reserva.id;
    this.formulario = { ...reserva };
  }

  eliminar(id: number): void {
    if (confirm('¿Seguro que querés eliminar esta reserva?')) {
      this.apiService.eliminarReserva(id).subscribe({
        next: () => this.cargarReservas(),
        error: (err) => console.error(err)
      });
    }
  }

  resetearFormulario(): void {
    this.editandoId = null;
    this.mensajeError = '';
    this.formulario = {
      fecha: '',
      hora_inicio: '',
      hora_fin: '',
      cantidad_personas: 1,
      estado: 'CONFIRMADA',
      observaciones: ''
    };
  }

  private manejarError(err: any): void {
    if (err.error?.non_field_errors) {
      this.mensajeError = err.error.non_field_errors[0];
    } else {
      this.mensajeError = 'Revisá los datos ingresados (verificá la fecha y el horario).';
    }
    this.cdr.detectChanges();
  }
}