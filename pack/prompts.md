PArchivo: prompts.md
# Prompts

## Prompt 01 · Identidad · Paleta, tipografías, forma y animación
**Tarea:** Configurar los tokens de diseño de la marca Bella Pausa: paleta de colores, tipografías locales (@font-face para Playfair Display y Lato desde pack/fuentes/), bordes, esquinas de 16 px, sombra suave y transiciones sutiles.
**Datos:** brief, sección 3 (Paleta de color), sección 4 (Tipografías) y sección 5 (Forma, menú y animación).
**Pega estos archivos (versión actual, con su ruta):**
- `src/styles/global.css`
- `src/components/ui/Contenedor.astro`
- `src/datos/sitio.ts`
**Devuélveme completos:**
- `src/styles/global.css` (REEMPLAZA)
- `src/components/ui/Contenedor.astro` (REEMPLAZA)
- `src/datos/sitio.ts` (REEMPLAZA)
**Borrar:** nada
**Terminado cuando:**
- Los colores definidos (--color-hueso #FFF8F5, --color-hueso-claro #F7E7E2, --color-tinta #34252B, --color-gris-600 #765F67, --color-gris-200 #E5CFCF, --color-acento #A83F62) y las fuentes Playfair Display y Lato se aplican en la web.
- Los elementos visuales usan esquinas redondeadas de 16 px, bordes de 1 px y sombra suave.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 02 · Marco · Encabezado, navegación, pie de página y páginas base
**Tarea:** Configurar la información general del sitio Bella Pausa, el menú con todas las páginas, el encabezado fijo con logo y botón de reserva, el pie de página con redes sociales y créditos, crear las páginas vacías con su título de pestaña correspondiente y retirar las secciones de ejemplo de la página de inicio.
**Datos:** brief, sección 6 (Mapa del sitio) y sección 8 (Marco general).
**Pega estos archivos (versión actual, con su ruta):**
- `src/datos/sitio.ts`
- `src/pages/index.astro`
- `src/components/Encabezado.astro`
**Devuélveme completos:**
- `src/datos/sitio.ts` (REEMPLAZA)
- `src/pages/index.astro` (REEMPLAZA)
- `src/components/Encabezado.astro` (REEMPLAZA)
- `src/pages/maquillaje.astro` (NUEVO)
- `src/pages/manicure.astro` (NUEVO)
- `src/pages/servicios.astro` (NUEVO)
- `src/pages/contacto.astro` (NUEVO)
**Borrar:**
- `src/components/inicio/Portada.astro`
- `src/components/Comprobacion.astro`
- `src/components/Pasos.astro`
**Terminado cuando:**
- El encabezado fijo muestra el logo `pack/logos/bella-pausa-logo.svg`, los enlaces a Inicio, Maquillaje, Manicure, Servicios y Contacto, y el botón "Reservar cita" que lleva a `/contacto`.
- En móvil, el menú se despliega correctamente; en computadora se muestra en barra horizontal visible.
- El pie de página muestra “© 2026 Bella Pausa. Belleza, creatividad y cuidado en cada detalle” y los enlaces a Instagram, TikTok y Pinterest.
- Cada una de las 5 páginas existe, carga su layout y muestra el título de pestaña exacto del plan.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 03 · Inicio · Portada
**Tarea:** Crear la sección Portada de la página de inicio con su imagen principal, títulos, textos y botones de acción, e importarla en index.astro.
**Datos:** brief, sección 9, Página Inicio, Sección Portada.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/index.astro`
**Devuélveme completos:**
- `src/components/inicio/Portada.astro` (NUEVO)
- `src/pages/index.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: fotografía arriba, título "Tu estilo, tu momento.", texto descriptivo y botones apilados abajo; computadora: 2 columnas 50/50 con texto y botones a la izquierda, fotografía `pack/imagenes/portada-bella-pausa.jpg` a la derecha.
**Referencia:** 1b (Fotografía grande y protagonista que comunica el estilo de la marca).
**Terminado cuando:**
- Se visualiza el H1 "Tu estilo, tu momento.", el texto descriptivo y los botones hacia `/servicios` y `/contacto`.
- La imagen `pack/imagenes/portada-bella-pausa.jpg` carga adaptada y con su texto alternativo.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 04 · Inicio · Servicios destacados
**Tarea:** Crear la sección Servicios destacados en la página de inicio con las 3 tarjetas de servicios (Maquillaje social, Manicure, Nail art), sus imágenes y el botón para ver todos los servicios, e importarla en index.astro.
**Datos:** brief, sección 9, Página Inicio, Sección Servicios destacados.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/index.astro`
**Devuélveme completos:**
- `src/components/inicio/ServiciosDestacados.astro` (NUEVO)
- `src/pages/index.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: título "SERVICIOS" y 3 tarjetas apiladas verticalmente; computadora: fila horizontal con las 3 tarjetas de servicios y botón al pie hacia `/servicios`.
**Referencia:** 2b (Fotografías de servicios centradas en tonos y acabados para inspirar la elección).
**Terminado cuando:**
- Se muestran las tarjetas para "Maquillaje social", "Manicure" y "Nail art" con sus imágenes respectivas (`pack/imagenes/maquillaje-social.jpg`, `pack/imagenes/manicure-clasica.jpg`, `pack/imagenes/nail-art.jpg`).
- El botón "Ver todos los servicios" enlaza a `/servicios`.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 05 · Inicio · Inspiración
**Tarea:** Crear la sección Inspiración con los 4 looks/diseños visuales y el botón para ver galería, e importarla en index.astro.
**Datos:** brief, sección 9, Página Inicio, Sección Inspiración.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/index.astro`
**Devuélveme completos:**
- `src/components/inicio/Inspiracion.astro` (NUEVO)
- `src/pages/index.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: título "INSPIRACIÓN", texto y elementos visuales apilados verticalmente; computadora: fila horizontal con 4 elementos visuales (Look 1, Look 2, Diseño de uñas 1, Diseño de uñas 2).
**Referencia:** 2a (Organización visual de estilos y acabados para facilitar la elección).
**Terminado cuando:**
- Se visualiza el título "Encuentra tu próximo look", el texto descriptivo y las 4 imágenes de inspiración (`pack/imagenes/look-natural.jpg`, `pack/imagenes/look-glam.jpg`, `pack/imagenes/uñas-francesas.jpg`, `pack/imagenes/uñas-nail-art.jpg`).
- El botón "Ver galería" enlaza a la galería correspondiente.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 06 · Inicio · Llamado a reservar
**Tarea:** Crear la sección Llamado a reservar con el mensaje de cierre y el botón hacia contacto, e importarla en index.astro.
**Datos:** brief, sección 9, Página Inicio, Sección Llamado a reservar.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/index.astro`
**Devuélveme completos:**
- `src/components/inicio/LlamadoReservar.astro` (NUEVO)
- `src/pages/index.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: título "RESERVA TU CITA", texto y botón apilados verticalmente; computadora: bloque centrado con título "¿LISTA PARA TU PRÓXIMA CITA?", texto y botón "Consultar disponibilidad".
**Referencia:** ninguna
**Terminado cuando:**
- Se muestra el bloque destacado con el título "¿Lista para tu próxima cita?", el texto de ayuda y el botón "Consultar disponibilidad" que redirige a `/contacto`.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 07 · Maquillaje · Portada Maquillaje
**Tarea:** Crear la sección de cabecera/portada de la página Maquillaje con el título y la descripción principal, e importarla en maquillaje.astro.
**Datos:** brief, sección 9, Página Maquillaje, Sección Portada Maquillaje.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/maquillaje.astro`
**Devuélveme completos:**
- `src/components/maquillaje/PortadaMaquillaje.astro` (NUEVO)
- `src/pages/maquillaje.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: título y texto apilados verticalmente; computadora: título y texto introductorio centrados con ancho medio de lectura.
**Referencia:** ninguna
**Terminado cuando:**
- Aparece el título "Maquillaje que va contigo" y el texto "Desde un acabado natural hasta un look más intenso, buscamos resaltar tu estilo sin dejar de sentirte tú".
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 08 · Maquillaje · Maquillaje natural
**Tarea:** Crear la sección Maquillaje natural con su imagen, botones de consulta e inspiración, e importarla en maquillaje.astro.
**Datos:** brief, sección 9, Página Maquillaje, Sección Maquillaje natural.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/maquillaje.astro`
**Devuélveme completos:**
- `src/components/maquillaje/MaquillajeNatural.astro` (NUEVO)
- `src/pages/maquillaje.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: imagen, título y botones apilados verticalmente; computadora: 2 columnas 50/50 con imagen a la izquierda y contenido a la derecha.
**Referencia:** 1a (Navegación organizada por categorías de belleza para encontrar rápidamente maquillaje por tipo).
**Terminado cuando:**
- Se visualiza el título "Maquillaje natural", la imagen `pack/imagenes/maquillaje-natural.jpg` y los botones "Consultar este servicio" (enlace a `/contacto`) y "Ver inspiración" (enlace ancla a la galería).
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 09 · Maquillaje · Maquillaje para eventos
**Tarea:** Crear la sección Maquillaje para eventos con su imagen y botones de acción, e importarla en maquillaje.astro.
**Datos:** brief, sección 9, Página Maquillaje, Sección Maquillaje para eventos.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/maquillaje.astro`
**Devuélveme completos:**
- `src/components/maquillaje/MaquillajeEventos.astro` (NUEVO)
- `src/pages/maquillaje.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: imagen, título y botones apilados; computadora: 2 columnas 50/50 con contenido a la izquierda e imagen a la derecha.
**Referencia:** 1a (Navegación organizada por categorías de belleza para encontrar rápidamente maquillaje por tipo).
**Terminado cuando:**
- Se muestra el título "Maquillaje para eventos", la imagen `pack/imagenes/maquillaje-evento.jpg` y los botones correspondientes.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 10 · Maquillaje · Look glam
**Tarea:** Crear la sección Look glam con su fotografía y botones de acción, e importarla en maquillaje.astro.
**Datos:** brief, sección 9, Página Maquillaje, Sección Look glam.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/maquillaje.astro`
**Devuélveme completos:**
- `src/components/maquillaje/LookGlam.astro` (NUEVO)
- `src/pages/maquillaje.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: imagen, título y botones apilados verticalmente; computadora: 2 columnas 50/50 con imagen a la izquierda y contenido a la derecha.
**Referencia:** 1a (Navegación organizada por categorías de belleza para encontrar rápidamente maquillaje por tipo).
**Terminado cuando:**
- Se muestra el título "Look glam", la imagen `pack/imagenes/maquillaje-glam.jpg` y los botones hacia `/contacto` y a la galería.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 11 · Maquillaje · Galería Maquillaje
**Tarea:** Crear la sección Galería en la página Maquillaje mostrando los distintos looks en una cuadrícula de imágenes grandes, e importarla en maquillaje.astro.
**Datos:** brief, sección 9, Página Maquillaje, Sección Galería Maquillaje.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/maquillaje.astro`
**Devuélveme completos:**
- `src/components/maquillaje/GaleriaMaquillaje.astro` (NUEVO)
- `src/pages/maquillaje.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: imágenes apiladas en una columna con bordes suaves; computadora: cuadrícula de 3 columnas con fotografías protagonistas de looks de maquillaje.
**Referencia:** 1b (Fotografía protagonista de belleza que muestra looks y comunica el estilo).
**Terminado cuando:**
- La galería muestra las fotografías correspondientes (`pack/imagenes/maquillaje-natural.jpg`, `pack/imagenes/maquillaje-evento.jpg`, `pack/imagenes/maquillaje-glam.jpg`).
- El ancla para "Ver inspiración" apunta de forma exacta a esta sección.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 12 · Manicure · Portada Manicure
**Tarea:** Crear la portada/cabecera de la página Manicure con su título y texto descriptivo, e importarla en manicure.astro.
**Datos:** brief, sección 9, Página Manicure, Sección Portada Manicure.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/manicure.astro`
**Devuélveme completos:**
- `src/components/manicure/PortadaManicure.astro` (NUEVO)
- `src/pages/manicure.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: título y texto apilados; computadora: bloque de cabecera centrado con título y descripción.
**Referencia:** ninguna
**Terminado cuando:**
- Se muestra el título "Detalles que hacen la diferencia" y el texto "Elige entre tonos clásicos, acabados modernos y diseños personalizados para tus uñas".
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 13 · Manicure · Manicure clásica
**Tarea:** Crear la sección Manicure clásica con su imagen representativa y botones de reserva y galería, e importarla en manicure.astro.
**Datos:** brief, sección 9, Página Manicure, Sección Manicure clásica.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/manicure.astro`
**Devuélveme completos:**
- `src/components/manicure/ManicureClasica.astro` (NUEVO)
- `src/pages/manicure.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: imagen, título y botones apilados; computadora: 2 columnas con imagen a un lado y bloque de texto y botones al otro.
**Referencia:** 2b (Fotografías centradas en tonos y acabados de uñas).
**Terminado cuando:**
- Se visualiza el título "Manicure clásica", la imagen `pack/imagenes/manicure-clasica.jpg` y los botones "Elegir diseño" y "Reservar manicure".
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 14 · Manicure · Esmaltado semipermanente
**Tarea:** Crear la sección Esmaltado semipermanente con imagen y botones de acción, e importarla en manicure.astro.
**Datos:** brief, sección 9, Página Manicure, Sección Esmaltado semipermanente.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/manicure.astro`
**Devuélveme completos:**
- `src/components/manicure/EsmaltadoSemipermanente.astro` (NUEVO)
- `src/pages/manicure.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: imagen, título y botones apilados; computadora: 2 columnas con contenido a un lado e imagen al otro.
**Referencia:** 2a (Colores de esmalte organizados visualmente).
**Terminado cuando:**
- Se visualiza el título "Esmaltado semipermanente", la imagen `pack/imagenes/esmaltes-tonos.jpg` y los botones funcionales hacia la galería y hacia contacto.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 15 · Manicure · Diseños de uñas
**Tarea:** Crear la sección Diseños de uñas con la fotografía de nail art personalizado y botones de acción, e importarla en manicure.astro.
**Datos:** brief, sección 9, Página Manicure, Sección Diseños de uñas.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/manicure.astro`
**Devuélveme completos:**
- `src/components/manicure/DisenosUnas.astro` (NUEVO)
- `src/pages/manicure.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: imagen, título y botones apilados verticalmente; computadora: 2 columnas con imagen a la izquierda y bloque de texto y botones a la derecha.
**Referencia:** 2b (Imágenes de uñas como inspiración para que la persona muestre qué diseño le gustaría).
**Terminado cuando:**
- Se visualiza el título "Diseños de uñas", la imagen `pack/imagenes/uñas-diseño-personalizado.jpg` y los botones de acción.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 16 · Manicure · Galería de tonos
**Tarea:** Crear la Galería de tonos de esmaltes con la presentación visual de acabados y colecciones, e importarla en manicure.astro.
**Datos:** brief, sección 9, Página Manicure, Sección Galería de tonos.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/manicure.astro`
**Devuélveme completos:**
- `src/components/manicure/GaleriaTonos.astro` (NUEVO)
- `src/pages/manicure.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: catálogo en cuadrícula de 2 columnas; computadora: catálogo con filtros visuales por color y acabado según la referencia de OPI.
**Referencia:** 2a (Colores de esmalte organizados visualmente con filtros por color y acabado).
**Terminado cuando:**
- Se muestra la sección con título "Galería de tonos" y la presentación organizada visualmente de tonos usando `pack/imagenes/esmaltes-tonos.jpg`.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 17 · Servicios y precios · Lista de servicios
**Tarea:** Crear la sección con la lista de servicios orientativos de Bella Pausa, precios provisionales, imagen y botón de consulta, e importarla en servicios.astro.
**Datos:** brief, sección 9, Página Servicios y precios, Sección Lista de servicios.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/servicios.astro`
**Devuélveme completos:**
- `src/components/servicios/ListaServicios.astro` (NUEVO)
- `src/pages/servicios.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: título, texto descriptivo, imagen `pack/imagenes/servicios-bella-pausa.jpg`, tarjetas con precios y botón apilados verticalmente; computadora: cabecera en 2 columnas con texto e imagen, seguida de tabla o tarjetas de servicios en 3 columnas y botón centrado al pie.
**Referencia:** 2b (Tarjetas de servicios con tonos y acabados).
**Terminado cuando:**
- Se visualizan los servicios "Maquillaje social — precio por confirmar", "Manicure clásica — precio por confirmar" y "Nail art — depende del diseño".
- El botón "Consultar precio y horario" redirige a `/contacto`.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 18 · Contacto · Contacto y reserva
**Tarea:** Crear la sección de contacto y reserva con datos, horarios, formulario o botón de WhatsApp, imagen del espacio de trabajo y botón de envío, e importarla en contacto.astro.
**Datos:** brief, sección 9, Página Contacto, Sección Contacto y reserva.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/contacto.astro`
**Devuélveme completos:**
- `src/components/contacto/ContactoReserva.astro` (NUEVO)
- `src/pages/contacto.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: título, texto, imagen, datos de contacto y formulario/WhatsApp apilados en una columna; computadora: 2 columnas con datos de contacto, horarios e imagen a la izquierda, y formulario o botón de WhatsApp a la derecha.
**Referencia:** ninguna
**Terminado cuando:**
- Se muestra el título "Hablemos de tu próxima cita", el texto descriptivo, el correo provisional hola@bellapausa.example y la imagen `pack/imagenes/contacto-bella-pausa.jpg`.
- Se presenta el formulario o botón de WhatsApp junto al botón "Enviar consulta".
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 19 · Todas las páginas · Revisión final
**Tarea:** Realizar una auditoría completa del sitio web revisando cada página (`/`, `/maquillaje`, `/manicure`, `/servicios`, `/contacto`) y sus componentes a 360, 768 y 1280 px de ancho, comprobando textos alternativos (alt) en todas las imágenes, el correcto funcionamiento de enlaces y botones, y corrigiendo únicamente errores detectados.
**Datos:** brief completo.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/index.astro`
- `src/pages/maquillaje.astro`
- `src/pages/manicure.astro`
- `src/pages/servicios.astro`
- `src/pages/contacto.astro`
- Componentes de sección correspondientes si presentan ajustes.
**Devuélveme completos:**
- Los archivos con correcciones (REEMPLAZA).
**Borrar:** nada
**Terminado cuando:**
- Todas las imágenes cuentan con su atributo `alt` descriptivo.
- Todos los botones y enlaces del menú, encabezado, cuerpo y pie navegan a las rutas correctas sin enlaces rotos.
- No hay desbordamiento horizontal ni fallos de disposición en 360 px, 768 px ni 1280 px.
- `npm run verificar` termina sin errores.ega aquí el bloque "Archivo: prompts.md" que te da la IA en la fase 2 (borra esta línea).
