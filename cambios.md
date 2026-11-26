# Registro de Cambios - Bella Pausa

## Resumen del Proyecto
Desarrollo y estructuración del sitio web multifágina para **Bella Pausa** (servicios de maquillaje profesional y manicure), utilizando **Astro**, componentes personalizados de UI (`Boton`, `Contenedor`, `Seccion`), estilos adaptados con Tailwind CSS y recursos gráficos locales optimizados.

---

## Fases de Implementación y Páginas Creadas

### 1. Página de Inicio (`index.astro`)
* **Estructura:** Integración de la portada principal (`Portada.astro`) junto a secciones dedicadas para servicios destacados y galería de inspiración.
* **Componentes:** Uso de tarjetas responsivas con efecto de zoom en imágenes al pasar el cursor y llamadas a la acción claras para motivar la reserva de citas.

### 2. Apartado de Maquillaje (`maquillaje.astro`)
* **Título principal:** “Maquillaje que va contigo”.
* **Enfoque:** Textos orientados a resaltar el estilo personal (“Desde un acabado natural hasta un look más intenso, buscamos resaltar tu estilo sin dejar de sentirte tú”).
* **Secciones implementadas:** Maquillaje natural, maquillaje para eventos y look glam, acompañados de una sección de galería interactiva conectada a los archivos gráficos locales (`maquillaje 1.webp`, `maquillaje 2.webp`, `maquillaje 3.jpg`).

### 3. Apartado de Manicure (`manicure.astro`)
* **Título principal:** “Detalles que hacen la diferencia”.
* **Enfoque:** Presentación de opciones de cuidado y diseño (“Elige entre tonos clásicos, acabados modernos y diseños personalizados para tus uñas”).
* **Secciones implementadas:** Manicure clásica, esmaltado semipermanente, diseños de uñas y cuidados posteriores, vinculados con las imágenes de la carpeta de recursos (`manicura 1.jpg`, `manicura 2.webp`, `manicura 3.webp`).

### 4. Página de Servicios y Precios (`servicios.astro`)
* **Título principal:** “Encuentra el servicio para ti”.
* **Enfoque:** Transparencia orientada a la consulta previa (“Revisa las opciones y consulta disponibilidad antes de confirmar tu cita”).
* **Estructura de precios:** Maquillaje social (precio por confirmar), manicure clásica (precio por confirmar) y nail art (depende del diseño).

### 5. Página de Contacto (`contacto.astro`)
* **Título principal:** “Hablemos de tu próxima cita”.
* **Enfoque:** Canales de comunicación directos y personalizados (“Escríbenos con el servicio que te interesa y, si tienes una referencia, compártela para conocer el estilo que buscas”).
* **Datos de contacto integrados:**
  * **Teléfono / WhatsApp:** +593 97 865 3774
  * **Correo electrónico:** sofi.mitrotti@gmail.com
  * **Redes sociales:** Instagram (`soff._cb`), TikTok (`@sofi.mitrotti`) y Pinterest (`@mitrottimaiz`).
* **Formulario interactivo:** Campos para nombre, selección de servicio de interés y descripción de la idea o referencia con redirección directa a la consulta.

---

## Configuración y Correcciones Técnicas
* **Rutas de Imágenes:** Corrección de las rutas relativas (`../../pack/imagenes/`) para asegurar el reconocimiento correcto por parte del motor de assets y optimización de imágenes en Astro (`ImageNotFound` resuelto).
* **Entorno de Desarrollo:** Verificación y pruebas locales exitosas del servidor mediante Astro CLI en `http://localhost:4321/` y compilación estática completa (`npm run build`).
