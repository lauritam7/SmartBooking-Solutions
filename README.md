# SmartBooking — Sistema de Gestión de Reservas

Aplicación web full-stack desarrollada para la gestión de reservas de turnos/espacios con control de roles (**Administrador** y **Cliente**), validación de disponibilidad horaria y fechas, y persistencia en base de datos relacional.

---

## Información Académica

* **Institución:** Instituto Superior Politécnico Córdoba (ISPC)
* **Módulo:** Módulo Programador Web
* **Alumna:** Laura Molina
* **Tribunal Evaluador:** Augusto Schaumburg, Ivana Soledad Rojas Corsico, Viviana Guillén

---

## Tecnologías Utilizadas

* **Backend:** Python, Django, Django REST Framework (DRF)
* **Base de Datos:** MySQL
* **Frontend:** Angular, TypeScript, HTML5, CSS3 / Bootstrap

---

## Funcionalidades Principales

* **Autenticación y Roles:** Registro e inicio de sesión de usuarios diferenciando permisos entre **Cliente** (crea, visualiza, edita y elimina sus propias reservas) y **Administrador** (visualiza y gestiona la totalidad de las reservas registradas).
* **Gestión de Reservas (CRUD):** Alta, lectura, edición y baja de reservas con selección de fecha, horario de inicio y fin, cantidad de personas, estado y observaciones.
* **Validaciones de Negocio:**
  * Bloqueo de reservas en fechas anteriores a la actual.
  * Validación de coherencia horaria (`hora_fin` posterior a `hora_inicio`).
  * Control de superposición de horarios en una misma fecha.

---

## Estructura del Proyecto

```text
smartbooking/
├── backend/                # Proyecto Django + API REST
│   ├── reservas/           # App principal (modelos, serializers, vistas, urls)
│   └── manage.py
├── frontend/               # Aplicación Angular
│   └── src/app/
│       ├── components/     # Login, Registro, Navbar, Reservas
│       └── services/       # Servicio de consumo de API HTTP
└── README.md
```