Primer Exámen Parcial - Programación Web Frontend
Manual de Implementación 

Integrantes
*Sebastián Eduardo Martínez Mendoza (Líder) - Ci: 4943941
*Alexis Gastón Cañete Agüero- Ci: 6004159
*Mateo Brizuela

Procedimiento
1)Descargar e instalar Node: Versión Node.js utilizada -> "v20.19.4". Versión de npm -> "v10.8.2".

    Windows: descargar de https://nodejs.org (LTS o Current 20).
    Linux/macOS: se puede usar nvm para instalar Node 20.

Para verificar versiones, ejecutar los comandos:
    node -v
    npm -v
    ng version

2)Instalar Angular CLI (se instala una vez):

    Ejecutar el comando: npm install -g @angular/cli

3)Identificar la carpeta del proyecto (en el caso de contar con un comprimido.zip, extraer el mismo) y abrir esa carpeta con Visual Studio Code (o editor preferido).

4)Instalar dependencias. Dentro de la carpeta del proyecto ejecutar el comando:
    npm install

5)Ejecutar en modo desarrollo para iniciar el proyecto, mediante el comando:
    npm start
Abrir el navegador en: http://localhost:4200/

6) Persistencia
La app no usa backend: guarda todo en localStorage del navegador.
Para “reiniciar” los datos:
Abrir el sitio.
  Herramientas del navegador → Application/Almacenamiento → Local Storage.
  Borrar claves: proveedores, productos, jaulas, turnos, turnos_detalle.
  Refrescar.

7)Estructura básica del proyecto
src/
  app/
    app.ts / app.html / app.routes.ts    # Shell + rutas
    features/
      home.html                           # Portada
      proveedores/ ...                    # CRUD de proveedores
      productos/ ...                      # CRUD de productos
      jaulas/ ...                         # CRUD + estado enUso
      turnos/ ...                         # Reserva (agendamiento + detalle)
      recepcion/ ...                      # Ejecución (asignar/liberar jaula)
    data/                                 # Repos/servicios (localStorage)
      proveedores.ts, productos.ts, jaulas.ts, turnos.ts, horarios.ts
    models.ts                              # Interfaces del dominio