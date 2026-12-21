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
