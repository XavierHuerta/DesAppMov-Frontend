# Desappmov Frontend (Web Móvil Escolar)

Este es el frontend para la aplicación escolar `desappmov`, desarrollado con **Angular** y estilizado con **Bootstrap 5** y **Angular Material**.

## 📋 Características

- Aplicación de Página Única (SPA) construida con Angular.
- Diseño responsivo utilizando Bootstrap 5.
- Componentes de UI de Angular Material.
- Gráficos integrados con `ng2-charts` y `chart.js`.
- Soporte para Docker y Nginx para despliegue en producción.
- Renderizado del lado del servidor (SSR) habilitado.

## 🚀 Requisitos Previos

- **Node.js**: Versión 18 o superior (se recomienda la LTS más reciente, el Dockerfile usa Node 22).
- **Angular CLI**: Instalado globalmente (`npm install -g @angular/cli`).

## 🛠️ Instalación y Configuración Local

1. **Clonar el repositorio:**

   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd desappmov_frontend
   ```

2. **Instalar dependencias:**

   ```bash
   npm install
   ```

## ▶️ Ejecución en Desarrollo

Para iniciar el servidor de desarrollo local:

```bash
ng serve
```

La aplicación estará disponible en `http://localhost:4200/`. La aplicación se recargará automáticamente si cambias algún archivo fuente.

## 📦 Construcción (Build)

Para construir el proyecto para producción:

```bash
ng build --configuration production
```

Los artefactos de construcción se almacenarán en el directorio `dist/`.

## 🐳 Docker

El proyecto está configurado para ejecutarse dentro de un contenedor Docker, utilizando Nginx para servir los archivos estáticos.

1. **Construir la imagen:**

   ```bash
   docker build -t desappmov-frontend .
   ```

2. **Ejecutar el contenedor:**

   ```bash
   docker run -d -p 80:80 desappmov-frontend
   ```

   La aplicación estará accesible en `http://localhost`.

## ⚙️ Configuración de Nginx

El archivo `nginx.conf` incluido configura el servidor para:
- Escuchar en el puerto 80.
- Servir la aplicación Angular desde `/usr/share/nginx/html`.
- Manejar el enrutamiento de la SPA redirigiendo todas las peticiones a `index.html`.

## 🧪 Tests

- **Unitarios:** Ejecuta `ng test` para correr los tests unitarios vía Karma.
