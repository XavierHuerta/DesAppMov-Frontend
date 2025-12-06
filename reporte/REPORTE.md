# Reporte de Implementación: Formularios de Registro

## Introducción

Este documento detalla el trabajo realizado para la implementación de los formularios de registro de alumnos y maestros en la aplicación web escolar. El objetivo fue crear componentes dedicados en Angular para capturar la información necesaria de cada tipo de usuario, siguiendo la arquitectura y estilo del proyecto.

## 1. Formulario de Registro de Alumnos

Se desarrolló un formulario para dar de alta a nuevos alumnos en el sistema.

### Implementación Técnica

El formulario se encapsuló como un "partial" de Angular, facilitando su reutilización e integración. Los archivos principales involucrados son:

-   **`src/app/partials/registro-alumnos/registro-alumnos.html`**: Contiene la estructura HTML del formulario, con campos para nombre, apellidos, matrícula, etc.
-   **`src/app/partials/registro-alumnos/registro-alumnos.scss`**: Define los estilos específicos para el formulario, asegurando una apariencia consistente con el resto de la aplicación.
-   **`src/app/partials/registro-alumnos/registro-alumnos.ts`**: Maneja la lógica del componente, incluyendo la validación de datos y la comunicación con el servicio `alumnos.service.ts` para enviar la información al backend.

### Resultado Visual

A continuación se muestran capturas de pantalla del formulario de registro de alumnos:

![Resultado del formulario de alumnos 1](./reporte/p1.png)
![Resultado del formulario de alumnos 2](./reporte/p2.png)

## 2. Formulario de Registro de Maestros

De manera similar, se creó un formulario para el registro de nuevos maestros.

### Implementación Técnica

Siguiendo el mismo patrón de arquitectura, se crearon los siguientes archivos:

-   **`src/app/partials/registro-maestros/registro-maestros.html`**: Estructura HTML del formulario con campos relevantes para los docentes, como número de empleado, especialidad, etc.
-   **`src/app/partials/registro-maestros/registro-maestros.scss`**: Estilos para el componente.
-   **`src/app/partials/registro-maestros/registro-maestros.ts`**: Lógica del componente, validaciones y comunicación con el `maestros.service.ts` para el envío de los datos.

### Resultado Visual

Capturas de pantalla del formulario de registro de maestros:

![Resultado del formulario de maestros 1](./reporte/p3.png)
![Resultado del formulario de maestros 1](./reporte/p4.png)
![Resultado del formulario de maestros 2](./reporte/p5.png)

## Conclusión

La implementación de estos formularios se realizó de manera modular y escalable, utilizando la arquitectura de componentes de Angular. Cada formulario cuenta con su propia lógica de validación y se integra con servicios específicos para manejar la persistencia de datos, sentando una base sólida para la gestión de usuarios en la plataforma.
