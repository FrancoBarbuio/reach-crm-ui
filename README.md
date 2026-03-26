# 🚀 Reach CRM - Frontend SPA

Una Single Page Application (SPA) interactiva desarrollada con **Angular**, diseñada para consumir la API de Reach CRM. Presenta una interfaz de usuario moderna con un tablero de ventas interactivo (Kanban).

<div align="center">
  <img src="https://img.shields.io/badge/angular-%23DD0031.svg?style=for-the-badge&logo=angular&logoColor=white" alt="Angular" />
  <img src="https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/rxjs-%23B7178C.svg?style=for-the-badge&logo=reactivex&logoColor=white" alt="RxJS" />
</div>

![Tablero Kanban de Reach CRM](./Reach-CRM.png)

## 🛠️ Stack Tecnológico
* **Framework:** Angular (Arquitectura Standalone Components)
* **Lenguaje:** TypeScript
* **Estilos & UI:** Tailwind CSS v3
* **Interactividad:** Angular CDK (Component Dev Kit)
* **Peticiones HTTP:** RxJS (Observables)

## ✨ Características Principales
* **Autenticación Segura (JWT):** Implementación de `HttpInterceptorFn` para adjuntar automáticamente el token Bearer en las cabeceras de peticiones salientes.
* **Tablero Kanban Dinámico:** Funcionalidad Drag & Drop construida con `@angular/cdk/drag-drop` para mover oportunidades de venta entre etapas (Prospecto -> Negociación -> Ganada) sincronizando el estado con el Backend en tiempo real.
* **Formularios Reactivos (Reactive Forms):** Validaciones complejas en tiempo real (ej. validación de email, campos requeridos) directamente en el componente TypeScript.
* **Gestión de Estado Local:** Reutilización inteligente de componentes visuales (Modales y Formularios) para alternar entre operaciones POST (Crear) y PUT (Editar) sin recargar la vista.

## 🚀 Cómo ejecutar en local
1. Clona este repositorio y navega a la carpeta.
2. Instala las dependencias de Node: `npm install`
3. Levanta el servidor de desarrollo: `ng serve`
4. Abre tu navegador en `http://localhost:4200`