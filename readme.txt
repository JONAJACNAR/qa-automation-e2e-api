PRUEBA TÉCNICA QA | AUTOMATIZACIÓN E2E Y APIS
================================================
Opciones seleccionadas: E2E 2 (SauceDemo) y APIs 3 (Swagger Petstore).
Framework: Cypress 15.8.1, JavaScript. Navegador: Electron incluido.

1. REQUISITOS
- Windows 10/11, Linux o macOS compatible con Cypress.
- Node.js 22 LTS y npm; conexión a Internet (npm, descarga de Cypress y sitios de prueba).
- No se necesita una cuenta privada para ejecutar las pruebas. Los datos son de demostración.

2. EJECUCIÓN PASO A PASO
1) Descomprimir el ZIP y abrir la carpeta qa-automation-e2e-api en Visual Studio Code.
2) Abrir Terminal > New Terminal (PowerShell o CMD en Windows).
3) Comprobar versiones: node -v  y  npm -v
4) Instalar dependencias: npm install
5) Validar sintaxis: npm run check
6) Ejecutar ambos ejercicios: npm test
   Este comando limpia las evidencias de ejecuciones anteriores y genera otras nuevas.
7) Revisar el resumen de Cypress y los archivos de reportes/. El código de salida distinto
   de cero indica fallo de ejecución o de aserciones. No presentar fallos como éxitos.
8) Opcional: npm run open para usar la interfaz de Cypress y observar los pasos.
   También se puede ejecutar solo la compra con npm run test:e2e, o solo la API con
   npm run test:api. Las pruebas individuales no limpian todas las evidencias; si se
   desea un conjunto coherente para entregar, ejecutar npm test al final.

En Windows, si PowerShell bloquea npm.ps1, usar CMD como terminal o npm.cmd.
Si Cypress no se instala: comprobar conectividad, proxy y ejecutar npx cypress verify.
No desactivar TLS ni las protecciones del navegador como solución.

3. COBERTURA Y ARCHIVOS
- cypress/e2e/compra.cy.js: login, dos productos, carrito, formulario, resumen y confirmación.
- cypress/pages/tienda.js: acciones de interfaz y aserciones.
- cypress/fixtures/compra.json: credenciales públicas del sitio y datos ficticios.
- cypress/e2e/usuarios.cy.js: POST, GET, PUT, GET, DELETE y verificación 404.
- cypress/support/petstore.js: registro de entradas y salidas HTTP.
- cypress.config.js: configuración, reporter JUnit, resumen JSON y capturas.
- reportes/matriz-de-pruebas.csv: cobertura esperada (no resultados observados).
- reportes/validacion-estatica.txt: comprobación de sintaxis y limitaciones.

4. EVIDENCIAS DE EJECUCIÓN REAL (generadas al ejecutar npm test)
- reportes/junit/: resultados XML por spec.
- reportes/ejecucion/: resumen JSON de los estados reales, fechas y errores.
- reportes/capturas/: seis capturas de pasos E2E si el flujo alcanza la confirmación;
  Cypress también genera capturas ante fallos de interfaz durante la ejecución.
- reportes/api/: archivos JSON por petición con método, URL, headers, entrada,
  estado HTTP, salida y duración. Si una aserción falla, se conserva la respuesta
  de ese paso; los pasos dependientes posteriores no se ejecutan.
La API pública usa un username e ID únicos por ejecución para reducir colisiones.
Si el flujo falla antes de eliminar, puede quedar el usuario de prueba en el servicio.
No eliminar usuarios ajenos. No publicar datos privados ni credenciales reales.

5. ENTREGA
1) Revisar los resultados y actualizar conclusiones.txt con los hallazgos reales.
2) Crear un único repositorio público en GitHub: qa-automation-e2e-api.
3) Subir el contenido completo del proyecto, incluyendo reportes reales y el
   package-lock.json generado por npm install. No subir node_modules ni secretos.
   Desde la raíz, con Git instalado:
      git init
      git add .
      git commit -m "Prueba tecnica QA E2E y APIs"
      git branch -M main
      git remote add origin https://github.com/TU_USUARIO/qa-automation-e2e-api.git
      git push -u origin main
   Crear antes el repositorio vacío (sin README automático) y reemplazar TU_USUARIO.
   Autenticar Git con el método autorizado por GitHub. Alternativa: GitHub Desktop.
4) Comprimir nuevamente el contenido del proyecto sin node_modules ni .git.
   Adjuntar ese ZIP en la evaluación y pegar la única URL pública en comentarios.

6. FUENTES TÉCNICAS
- https://www.saucedemo.com/
- https://petstore.swagger.io/ (API v2)
- https://docs.cypress.io/api/commands/request
- https://docs.cypress.io/api/commands/screenshot
- https://docs.cypress.io/app/tooling/reporters

Estado de este paquete inicial: implementación y validación estática; ejecución
funcional pendiente por falta de conectividad de red en el entorno de preparación.
