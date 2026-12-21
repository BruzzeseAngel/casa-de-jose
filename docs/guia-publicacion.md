# La Casa de José · Preparación para publicar

## Vista local

Con Node 22, ejecutar `npm ci` y `npm run dev`. Sin configuración se usan precios ficticios y una ilustración de Atacama. Para revisar ambos grupos de pruebas ejecutar `npm test` y `npm test --prefix functions`. Compilar mediante `npm run build`.

## Antes de publicar

- Verificar el proyecto de Firebase y su destino de Hosting. El alias del repositorio es de pruebas. Configurar en .env los identificadores del proyecto correcto y VITE_DEMO_MODE=false. Verificar reglas, autenticación, dominio autorizado, App Check, envío de correo y una solicitud completa.
- Revisar disponibilidad, impuestos, tarifas y fotos con el propietario. La cotización requiere confirmación del hostal.
- El árbol del hostal abre el carrusel. En Administración → Portada agregar fotos horizontales de espacios comunes. Dejar el motivo principal hacia la derecha y probar el recorte en celular. Si no hay fotos de portada se usa VITE_HERO_IMAGE_URL o las imágenes habilitadas de servicios. Si faltan todas se muestra una ilustración local.
- Las nuevas subidas de menos de 5 MB se optimizan en navegadores compatibles. Conservar los originales fuera de la web. Para fotos antiguas, subir desde el original, revisar la nueva versión, ordenar y sólo entonces retirar la antigua. Probar primero con una categoría.
- Confirmar que los enlaces a @casadejoseatacama y +56 9 9794 9946 abran las cuentas correctas. Las variables VITE_INSTAGRAM y VITE_WHATSAPP permiten reemplazarlas o dejarlas vacías para ocultarlas.
- El mapa y el enlace a la ficha funcionan sin la clave opcional. Para abrir la ficha dentro de la página habilitar Maps JavaScript API y Places UI Kit con facturación en Google Cloud. Revisar precios y configurar cuotas y alertas. Restringir la clave de navegador a esas API y a los dominios autorizados. Configurar VITE_GOOGLE_MAPS_KEY y recompilar. Ninguna variable VITE es secreta.
- Probar las indicaciones desde /ubicacion. En Inicio, al acercarse al bloque de reseñas, se carga automáticamente el componente de Google. Si la clave falta o falla la carga, la sección se oculta en producción. La demo muestra un aviso. Verificar las reseñas y los créditos en el dominio autorizado y revisar el aviso de privacidad.

[Documentación del componente de Google](https://developers.google.com/maps/documentation/javascript/places-ui-kit/place-details)

## Activar reseñas de Google en el sitio

1. En [Facturación](https://console.cloud.google.com/billing/linkedaccount?project=casa-de-jose-pruebas), confirmar que el proyecto seleccionado sea el de pruebas y que tenga una cuenta vinculada y activa. Para producción acordar con el propietario quién administra el proyecto y los pagos.
2. En APIs y servicios → Biblioteca, habilitar Maps JavaScript API y Places UI Kit. Configurar alertas de presupuesto y revisar las cuotas disponibles. Una alerta no detiene los cobros.
3. En Credenciales, crear una clave de navegador exclusiva para este uso. Restringir por sitios web a `http://127.0.0.1:5173/*` para la prueba local y por API a los dos servicios anteriores. Usar una clave separada en producción limitada al dominio real. La Maps Demo Key no incluye opiniones ni fotos de usuarios.
4. En la raíz del repositorio, junto a package.json, añadir `VITE_GOOGLE_MAPS_KEY=valor_de_la_clave` a .env.local sin sobrescribir el resto de variables. Reiniciar con `npm run dev` y abrir http://127.0.0.1:5173/. No subir .env.local al repositorio. La clave de navegador será visible en el sitio y depende de las restricciones configuradas.
5. Bajar en Inicio hasta las opiniones. Confirmar el nombre del hostal, la puntuación, las reseñas y las atribuciones. La ficha usa el identificador ChIJuZ-nlVR0qZYRfRr7RRI0yxU. Ante un fallo revisar la consola del navegador, los dominios permitidos y las API del proyecto. El archivo HTML de muestra no lee .env.local.
6. Antes de publicar, configurar la clave en el entorno de compilación, recompilar y repetir la prueba en el dominio final.

## Contenido para validar con el propietario

La historia toma como referencia [Revista Traveling, junio de 2025, p. 39](https://www.revistatraveling.cl/wp-content/uploads/2025/06/Edicion-Junio-2025-Final.pdf#page=39). Confirmar el año y el relato con la familia. Las preguntas frecuentes ofrecen orientación general, sin indicar acuerdos comerciales. Confirmar horarios de llegada, agencias y traslados antes de añadir nombres, precios o condiciones. Actualizar los cinco idiomas en src/components/HostalGuide.jsx.
