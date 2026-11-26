Archivo: brief.md
# Brief del proyecto: BELLA PAUSA

## 1. La marca
- **Nombre:** Bella Pausa
- **Tipo de proyecto:** Marca ficticia de belleza y cuidado personal
- **Tipo:** marca ficticia de belleza con servicios de maquillaje y manicure.
- **Enfoque:** Maquillaje y manicure
- **Público:** Personas de 16 a 35 años interesadas en belleza
- **Formato:** Sitio web adaptable a celular y computadora
- **Objetivo del proyecto:** Crear una web de belleza que presente servicios de maquillaje y manicure de forma clara y atractiva. El sitio permitirá explorar estilos, revisar servicios, conocer precios orientativos y solicitar una cita desde el celular o la computadora.
- **Qué hace y para quién:** ofrece servicios de maquillaje social y diseños de uñas para personas que quieren arreglarse para eventos o darse un momento de cuidado personal.
- **Personalidad:** delicada, moderna y cercana.
- **Eslogan:** “Tu estilo, tu momento”.
- **Descripción para Google (máx. 155 caracteres):** Bella Pausa ofrece maquillaje social y manicure con estilos actuales, atención cercana e ideas para que expreses tu personalidad.

## 2. Referencias
- **1a (Sephora):** Navegación organizada por categorías de belleza para encontrar rápidamente maquillaje por tipo. Se aplica en: menú y sección “Maquillaje” de Bella Pausa.
- **1b (Sephora):** Fotografías grandes que muestran looks y productos para comunicar el estilo de la marca antes de leer demasiado. Se aplica en: imagen principal de Inicio y galería de maquillaje.
- **2a (OPI):** Colores de esmalte organizados visualmente por tonos y colecciones para facilitar comparar estilos y elegir una idea. Se aplica en: galería de manicure, con filtros por color y acabado.
- **2b (OPI):** Fotografías centradas en tonos y acabados de uñas como inspiración para que la persona muestre qué diseño le gustaría. Se aplica en: sección “Diseños de uñas” y tarjetas de servicios.

## 3. Paleta de color
| Color | Código | Uso |
| --- | --- | --- |
| Fondo | #FFF8F5 | Fondo general de la página |
| Superficie | #F7E7E2 | Tarjetas, bloques y secciones |
| Texto | #34252B | Títulos y texto principal |
| Texto suave | #765F67 | Fechas, etiquetas y texto secundario |
| Borde | #E5CFCF | Líneas, separadores y contornos |
| Marca | #A83F62 | Botones, enlaces activos y resaltados |
| Texto sobre marca | #FFFFFF | Texto sobre botones frambuesa |

## 4. Tipografías
| Uso | Familia | Pesos | Archivo local |
| --- | --- | --- | --- |
| Títulos de páginas, encabezados y frases destacadas | Playfair Display | 600, 700 | `pack/fuentes/` POR DEFINIR |
| Párrafos, menú, descripciones de servicios y botones | Lato | 400, 700 | `pack/fuentes/` POR DEFINIR |

## 5. Forma, menú y animación
| Decisión | Elección | Motivo |
| --- | --- | --- |
| Esquinas | 16 px | Sensación suave y contemporánea. |
| Bordes | 1 px | Separación discreta entre tarjetas. |
| Sombra | Suave | Dar profundidad sin recargar el diseño. |
| Ancho del contenido | Medio | Mantener la lectura cómoda y dar espacio a las fotografías. |
| Menú | Barra visible; desplegable en celular | Acceso rápido en computadora y navegación ordenada en móvil. |
| Encabezado fijo | Sí | Mantener el menú y el botón de cita accesibles. |
| Animación | Sutil | Transiciones suaves al pasar por tarjetas y botones; respetar reducir movimiento. |

## 6. Mapa del sitio
| Página | Menú | Título de pestaña | Secciones en orden | Ruta | Archivo de página |
| --- | --- | --- | --- | --- | --- |
| Inicio | Inicio | Bella Pausa \| Maquillaje y manicure | 1) Encabezado; 2) imagen principal; 3) servicios destacados; 4) diseños populares; 5) opiniones; 6) botón para reservar; 7) pie de página. | `/` | `src/pages/index.astro` |
| Maquillaje | Maquillaje | Maquillaje social \| Bella Pausa | 1) Título; 2) maquillaje natural; 3) maquillaje de evento; 4) maquillaje glam; 5) galería; 6) preguntas frecuentes. | `/maquillaje` | `src/pages/maquillaje.astro` |
| Manicure | Manicure | Manicure y diseños de uñas \| Bella Pausa | 1) Título; 2) manicure clásica; 3) esmaltado semipermanente; 4) diseños y nail art; 5) galería de tonos; 6) cuidados posteriores. | `/manicure` | `src/pages/manicure.astro` |
| Servicios y precios | Servicios | Servicios y precios \| Bella Pausa | 1) Lista de servicios; 2) descripción y duración orientativa; 3) precios de ejemplo por confirmar; 4) botón para consultar disponibilidad. | `/servicios` | `src/pages/servicios.astro` |
| Contacto | Contacto | Reserva y contacto \| Bella Pausa | 1) Texto de bienvenida; 2) datos de contacto; 3) formulario o botón de WhatsApp; 4) horarios; 5) ubicación si aplica. | `/contacto` | `src/pages/contacto.astro` |

## 7. Bocetos
- **Computadora:**
  - Encabezado: logo a la izquierda ("BELLA PAUSA"), menú horizontal a la derecha ("Inicio | Maquillaje | Manicure | Servicios | Contacto").
  - Portada: 2 columnas 50/50; izquierda texto con título "Tu estilo, tu momento." y botón "[Reservar cita]"; derecha fotografía grande "[Fotografía de maquillaje y uñas]".
  - Servicios destacados: fila horizontal con 3 tarjetas: "[Maquillaje social]", "[Manicure]", "[Nail art]".
  - Inspiración: fila horizontal con 4 elementos visuales: "[Look 1]", "[Look 2]", "[Diseño de uñas 1]", "[Diseño de uñas 2]".
  - Llamado a reservar: bloque centrado con título "¿LISTA PARA TU PRÓXIMA CITA?" y botón "[Consultar disponibilidad]".
  - Pie de página: enlaces y créditos en una línea: "Sobre Bella Pausa · Contacto · Instagram · TikTok · © Bella Pausa".
- **Celular:**
  - Encabezado: logo "BELLA PAUSA" a la izquierda, icono de menú hamburguesa a la derecha.
  - Portada: apilado vertical; arriba fotografía "[Foto de belleza]", abajo título "Tu estilo, tu momento." y botón "[Reservar cita]".
  - Servicios destacados: título "SERVICIOS" y tarjetas apiladas verticalmente: "[Maquillaje social]", "[Manicure]", "[Nail art]".
  - Inspiración: título "INSPIRACIÓN" y elementos en lista vertical: "[Look 1]", "[Look 2]", "[Diseño de uñas]".
  - Llamado a reservar: título "RESERVA TU CITA" y botón "[Consultar disponibilidad]" apilados verticalmente.
  - Pie de página: elementos en lista vertical/compacta: "Contacto · Redes · © Bella Pausa".

## 8. Marco general
- **Logo:** `pack/logos/bella-pausa-logo.svg`
- **Menú:** Inicio · Maquillaje · Manicure · Servicios · Contacto
- **Botón en encabezado:** “Reservar cita” → Contacto
- **Encabezado fijo:** Sí
- **Tipo de menú:** Barra visible en computadora; desplegable en celular
- **Correo provisional:** hola@bellapausa.example (reemplazar por un correo real)
- **Redes sociales:**
  - Instagram → https://www.instagram.com/ (sustituir por perfiles oficiales cuando existan)
  - TikTok → https://www.tiktok.com/ (sustituir por perfiles oficiales cuando existan)
  - Pinterest → https://www.pinterest.com/ (sustituir por perfiles oficiales cuando existan)
- **Pie de página:** “© 2026 Bella Pausa. Belleza, creatividad y cuidado en cada detalle”.

## 9. Contenido de las páginas

### Página: Inicio
- **Ruta:** `/`
- **Archivo:** `src/pages/index.astro`
- **Título de pestaña:** Bella Pausa | Maquillaje y manicure

#### Sección: Portada
- **Componente:** `src/components/inicio/Portada.astro`
- **Título:** “Tu estilo, tu momento”.
- **Texto:** “Maquillaje y manicure para acompañarte en tus días especiales y en esos momentos que quieres dedicarte a ti”.
- **Botones:**
  - “Conoce nuestros servicios” → Servicios y precios.
  - “Reservar cita” → Contacto.
- **Imagen:** `pack/imagenes/portada-bella-pausa.jpg` — fotografía luminosa con productos de maquillaje y manos con manicure cuidada.
- **Disposición:** celular: foto arriba, título, texto y botones apilados abajo; computadora: texto y botones a la izquierda, imagen a la derecha (50/50).
- **Referencia:** 1b (Fotografía grande y protagonista que comunica el estilo de la marca antes de leer demasiado).

#### Sección: Servicios destacados
- **Componente:** `src/components/inicio/ServiciosDestacados.astro`
- **Título:** Servicios destacados
- **Texto / Elementos:**
  1. “Maquillaje social” — un look pensado para celebraciones, cenas y eventos.
  2. “Manicure” — cuidado de uñas y esmaltado con tonos clásicos o actuales.
  3. “Nail art” — diseños personalizados para expresar tu estilo.
- **Botón:** “Ver todos los servicios” → Servicios y precios.
- **Imágenes:** `pack/imagenes/maquillaje-social.jpg`, `pack/imagenes/manicure-clasica.jpg`, `pack/imagenes/nail-art.jpg` — una imagen propia o autorizada por servicio.
- **Disposición:** celular: título y tarjetas apiladas verticalmente; computadora: título arriba y 3 tarjetas alineadas en fila horizontal.
- **Referencia:** 2b (Fotografías de servicios centradas en tonos y acabados para inspirar la elección).

#### Sección: Inspiración
- **Componente:** `src/components/inicio/Inspiracion.astro`
- **Título:** “Encuentra tu próximo look”.
- **Texto:** “Guarda ideas de colores, acabados y estilos para tu próxima cita”.
- **Botón:** “Ver galería” → Maquillaje o Manicure, según el diseño.
- **Imágenes:** `pack/imagenes/look-natural.jpg`, `pack/imagenes/look-glam.jpg`, `pack/imagenes/uñas-francesas.jpg`, `pack/imagenes/uñas-nail-art.jpg` — ejemplos de looks y diseños.
- **Disposición:** celular: título, texto y elementos visuales apilados verticalmente; computadora: título, texto y 4 elementos visuales en fila horizontal.
- **Referencia:** 2a (Organización visual de estilos y acabados para facilitar la elección).

#### Sección: Opiniones
- **Componente:** `src/components/inicio/Opiniones.astro`
- **Título:** POR DEFINIR
- **Texto:** POR DEFINIR
- **Imágenes:** POR DEFINIR
- **Disposición:** POR DEFINIR
- **Referencia:** ninguna

#### Sección: Llamado a reservar
- **Componente:** `src/components/inicio/LlamadoReservar.astro`
- **Título:** “¿Lista para tu próxima cita?”.
- **Texto:** “Cuéntanos qué tienes en mente y te ayudaremos a elegir el servicio ideal”.
- **Botón:** “Consultar disponibilidad” → Contacto.
- **Imágenes:** ninguna
- **Disposición:** celular: título, texto y botón apilados verticalmente; computadora: bloque centrado con título, texto y botón.
- **Referencia:** ninguna

---

### Página: Maquillaje
- **Ruta:** `/maquillaje`
- **Archivo:** `src/pages/maquillaje.astro`
- **Título de pestaña:** Maquillaje social | Bella Pausa

#### Sección: Portada Maquillaje
- **Componente:** `src/components/maquillaje/PortadaMaquillaje.astro`
- **Título:** “Maquillaje que va contigo”.
- **Texto:** “Desde un acabado natural hasta un look más intenso, buscamos resaltar tu estilo sin dejar de sentirte tú”.
- **Botones:** POR DEFINIR
- **Imágenes:** ninguna
- **Disposición:** celular: título y texto apilados; computadora: título y texto centrados.
- **Referencia:** ninguna

#### Sección: Maquillaje natural
- **Componente:** `src/components/maquillaje/MaquillajeNatural.astro`
- **Título:** Maquillaje natural
- **Texto:** POR DEFINIR
- **Botones:**
  - “Consultar este servicio” → Contacto.
  - “Ver inspiración” → galería.
- **Imagen:** `pack/imagenes/maquillaje-natural.jpg` — fotografía de look natural.
- **Disposición:** celular: imagen, texto y botones apilados; computadora: imagen a un lado y contenido al otro (50/50).
- **Referencia:** 1a (Navegación organizada por categorías de belleza para encontrar rápidamente maquillaje por tipo).

#### Sección: Maquillaje para eventos
- **Componente:** `src/components/maquillaje/MaquillajeEventos.astro`
- **Título:** Maquillaje para eventos
- **Texto:** POR DEFINIR
- **Botones:**
  - “Consultar este servicio” → Contacto.
  - “Ver inspiración” → galería.
- **Imagen:** `pack/imagenes/maquillaje-evento.jpg` — fotografía de look de evento.
- **Disposición:** celular: imagen, texto y botones apilados; computadora: imagen a un lado y contenido al otro (50/50).
- **Referencia:** 1a (Navegación organizada por categorías de belleza para encontrar rápidamente maquillaje por tipo).

#### Sección: Look glam
- **Componente:** `src/components/maquillaje/LookGlam.astro`
- **Título:** Look glam
- **Texto:** POR DEFINIR
- **Botones:**
  - “Consultar este servicio” → Contacto.
  - “Ver inspiración” → galería.
- **Imagen:** `pack/imagenes/maquillaje-glam.jpg` — fotografía de look glam.
- **Disposición:** celular: imagen, texto y botones apilados; computadora: imagen a un lado y contenido al otro (50/50).
- **Referencia:** 1a (Navegación organizada por categorías de belleza para encontrar rápidamente maquillaje por tipo).

#### Sección: Galería Maquillaje
- **Componente:** `src/components/maquillaje/GaleriaMaquillaje.astro`
- **Título:** Galería
- **Texto:** POR DEFINIR
- **Botones:** POR DEFINIR
- **Imágenes:** `pack/imagenes/maquillaje-natural.jpg`, `pack/imagenes/maquillaje-evento.jpg`, `pack/imagenes/maquillaje-glam.jpg` — fotografías de looks distintos.
- **Disposición:** celular: cuadrícula de 1 columna; computadora: cuadrícula de 3 columnas con fotos grandes.
- **Referencia:** 1b (Fotografía protagonista de belleza que muestra looks y comunica el estilo).

#### Sección: Preguntas frecuentes
- **Componente:** `src/components/maquillaje/PreguntasFrecuentes.astro`
- **Título:** Preguntas frecuentes
- **Texto:** POR DEFINIR
- **Botones:** POR DEFINIR
- **Imágenes:** ninguna
- **Disposición:** celular: lista de preguntas apiladas verticalmente; computadora: acordeón o bloque centrado.
- **Referencia:** ninguna

---

### Página: Manicure
- **Ruta:** `/manicure`
- **Archivo:** `src/pages/manicure.astro`
- **Título de pestaña:** Manicure y diseños de uñas | Bella Pausa

#### Sección: Portada Manicure
- **Componente:** `src/components/manicure/PortadaManicure.astro`
- **Título:** “Detalles que hacen la diferencia”.
- **Texto:** “Elige entre tonos clásicos, acabados modernos y diseños personalizados para tus uñas”.
- **Botones:** POR DEFINIR
- **Imágenes:** ninguna
- **Disposición:** celular: título y texto apilados; computadora: título y texto centrados.
- **Referencia:** ninguna

#### Sección: Manicure clásica
- **Componente:** `src/components/manicure/ManicureClasica.astro`
- **Título:** Manicure clásica
- **Texto:** POR DEFINIR
- **Botones:**
  - “Elegir diseño” → galería.
  - “Reservar manicure” → Contacto.
- **Imagen:** `pack/imagenes/manicure-clasica.jpg`
- **Disposición:** celular: imagen, texto y botones apilados; computadora: distribución en 2 columnas (imagen y texto).
- **Referencia:** 2b (Fotografías centradas en tonos y acabados).

#### Sección: Esmaltado semipermanente
- **Componente:** `src/components/manicure/EsmaltadoSemipermanente.astro`
- **Título:** Esmaltado semipermanente
- **Texto:** POR DEFINIR
- **Botones:**
  - “Elegir diseño” → galería.
  - “Reservar manicure” → Contacto.
- **Imagen:** `pack/imagenes/esmaltes-tonos.jpg`
- **Disposición:** celular: imagen, texto y botones apilados; computadora: distribución en 2 columnas (imagen y texto).
- **Referencia:** 2a (Colores de esmalte organizados visualmente).

#### Sección: Diseños de uñas
- **Componente:** `src/components/manicure/DisenosUnas.astro`
- **Título:** Diseños de uñas
- **Texto:** POR DEFINIR
- **Botones:**
  - “Elegir diseño” → galería.
  - “Reservar manicure” → Contacto.
- **Imagen:** `pack/imagenes/uñas-diseño-personalizado.jpg` — fotos de manos y diseños de uñas.
- **Disposición:** celular: imagen, texto y botones apilados; computadora: distribución en 2 columnas (imagen y texto).
- **Referencia:** 2b (Imágenes de uñas como inspiración para mostrar qué diseño gustaría).

#### Sección: Galería de tonos
- **Componente:** `src/components/manicure/GaleriaTonos.astro`
- **Título:** Galería de tonos
- **Texto:** POR DEFINIR
- **Botones:** POR DEFINIR
- **Imagen:** `pack/imagenes/esmaltes-tonos.jpg`
- **Disposición:** celular: cuadrícula de 2 columnas; computadora: catálogo con filtros visuales por color y acabado.
- **Referencia:** 2a (Colores de esmalte organizados visualmente con filtros por color y acabado).

#### Sección: Cuidados posteriores
- **Componente:** `src/components/manicure/CuidadosPosteriores.astro`
- **Título:** Cuidados posteriores
- **Texto:** POR DEFINIR
- **Botones:** POR DEFINIR
- **Imágenes:** ninguna
- **Disposición:** celular: lista apilada verticalmente; computadora: tarjetas o lista en 2 o 3 columnas.
- **Referencia:** ninguna

---

### Página: Servicios y precios
- **Ruta:** `/servicios`
- **Archivo:** `src/pages/servicios.astro`
- **Título de pestaña:** Servicios y precios | Bella Pausa

#### Sección: Lista de servicios
- **Componente:** `src/components/servicios/ListaServicios.astro`
- **Título:** “Encuentra el servicio para ti”.
- **Texto:** “Revisa las opciones y consulta disponibilidad antes de confirmar tu cita”.
- **Servicios de ejemplo:**
  - Maquillaje social — precio por confirmar
  - Manicure clásica — precio por confirmar
  - Nail art — depende del diseño
- **Botón:** “Consultar precio y horario” → Contacto.
- **Imagen:** `pack/imagenes/servicios-bella-pausa.jpg` — composición de productos y herramientas limpias.
- **Disposición:** celular: título, texto, imagen, tarjetas de servicios con precios y botón apilados verticalmente; computadora: encabezado con imagen a un lado y contenido al otro, seguido de tabla o tarjetas de servicios con botón al pie.
- **Referencia:** 2b (Tarjetas de servicios con acabados).

---

### Página: Contacto
- **Ruta:** `/contacto`
- **Archivo:** `src/pages/contacto.astro`
- **Título de pestaña:** Reserva y contacto | Bella Pausa

#### Sección: Contacto y reserva
- **Componente:** `src/components/contacto/ContactoReserva.astro`
- **Título:** “Hablemos de tu próxima cita”.
- **Texto:** “Escríbenos con el servicio que te interesa y, si tienes una referencia, compártela para conocer el estilo que buscas”.
- **Datos y bloques:**
  - Datos de contacto: Correo provisional: hola@bellapausa.example
  - Horarios de atención: POR DEFINIR
  - Formulario o WhatsApp: formulario de contacto o botón de WhatsApp
  - Ubicación si aplica: POR DEFINIR
- **Botón:** “Enviar consulta” → formulario de contacto o WhatsApp cuando se configure.
- **Imagen:** `pack/imagenes/contacto-bella-pausa.jpg` — espacio de trabajo limpio y organizado.
- **Disposición:** celular: título, texto, imagen, datos de contacto, horarios y formulario/WhatsApp apilados en una columna; computadora: 2 columnas; izquierda datos de contacto, horarios e imagen; derecha formulario o botón de WhatsApp.
- **Referencia:** ningunaPega aquí el bloque "Archivo: brief.md" que te da la IA en la fase 2 (borra esta línea).
