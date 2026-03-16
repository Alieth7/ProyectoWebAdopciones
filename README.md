# Sistema de Gestión Web para el Control de Adopcion de Mascotas

Una aplicación web construida con **Laravel 10**, que integra herramientas de administración, geolocalización y reportes basicos automatizados.

## Stack Tecnológico
*   **Backend:** PHP 8.1+ / [Laravel 10.x](https://laravel.com)
*   **Frontend:** [Bootstrap 5](https://getbootstrap.com) mediante el template **Mazer**.
*   **Mapas:** Integración de geolocalización con [Leaflet.js](https://leafletjs.com).
*   **Reportes:** Generación de facturas/documentos con [domPDF](https://github.com).
*   **API/Networking:** Guzzle para peticiones HTTP y Laravel Sanctum para autenticación ligera.

## Funcionalidades Principales
*   **Dashboard Administrativo:** Interfaz responsiva basada en el template **Mazer**.
*   **Módulo de Mapas:** Visualización de puntos geográficos en tiempo real usando Leaflet.
*   **Exportación de Datos:** Generación dinámica de reportes en formato PDF.
*   **Seguridad:** Autenticación y protección de rutas mediante el middleware de Laravel.

## Arquitectura de Base de Datos
El diseño y modelado de datos fue realizado íntegramente desde cero:

*   **Motor:** MySQL administrado con **MySQL Workbench**.
*   **Gestión:** Implementación total mediante **Migrations de Laravel** para un despliegue controlado.
*   **Modelado:** Uso de relaciones avanzadas en **Eloquent ORM** (One-to-Many / Many-to-Many).


## Estado del Proyecto: [50% / 60%] - En progreso
Este repositorio funciona como una **exhibición de habilidades técnicas**. Actualmente me encuentro avanzando y mejorando las siguientes áreas:
*   [ ] Gestion de adopciones (tanto frontend como backend).
*   [ ] Integracion y comunicacion de la aplicacion con dispositivo gps.
*   [ ] Refactorización de controladores para mayor escalabilidad.
*   [ ] Mejora de la experiencia de usuario (UX).

Créditos y Recursos
Diseño UI: Mazer Admin Dashboard.

Lógica y Desarrollo: Alieth7.

