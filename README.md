#### Birthday Service

- Se tiene un backend y frontend
- Tambien estructura de carpetas que siguen el patron hexagonal

### Para ejecutar:

Backend:
Tener cuidado en ejecutar el backend desde la carpeta raiz del proyecto,
ya que si se ejecuta desde otra carpeta se tiene un problema con las rutas y no encuentra el archivo.txt de empleados. Entonces:

$birthday> node ./src/backend/app.js

Para ejecutar las pruebas:
$birthday> npm run test
