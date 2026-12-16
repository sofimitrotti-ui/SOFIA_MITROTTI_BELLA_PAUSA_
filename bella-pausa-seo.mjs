import fs from "node:fs";
import path from "node:path";
import { createInterface } from "node:readline/promises";

// Ejecutar desde la carpeta original del proyecto Astro.
const root = process.cwd();
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");
const exists = (name) => fs.existsSync(path.join(root, name));
const pending = new Map();
const write = (name, content) => pending.set(name, content);
const fail = (message) => {
  console.error(message);
  process.exit(1);
};
if (
  !exists("astro.config.mjs") ||
  !exists("src/layouts/Layout.astro") ||
  !exists("src/pages/index.astro")
) {
  fail("Abre la terminal en la carpeta de Bella Pausa (donde esta package.json).");
}
let address = process.argv[2];
if (!address) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  address = await rl.question("Pega el enlace PUBLICADO de Bella Pausa (https://....pages.dev): ");
  rl.close();
}
let domain;
try {
  const url = new URL(address.trim());
  if (
    url.protocol !== "https:" ||
    url.hostname === "localhost" ||
    url.pathname !== "/" ||
    url.search ||
    url.hash ||
    url.username ||
    url.password ||
    url.hostname.includes("tu-dominio")
  )
    throw Error();
  domain = url.origin;
} catch {
  fail("Usa la direccion HTTPS real de Cloudflare, sin rutas ni parametros. No uses localhost.");
}

const pages = {
  "index.astro": [
    "Bella Pausa | Maquillaje y manicure",
    "Descubre Bella Pausa, un espacio dedicado al maquillaje y manicure. Realza tu belleza, encuentra tu estilo y reserva tu próximo momento de cuidado personal.",
  ],
  "maquillaje.astro": [
    "Maquillaje profesional | Bella Pausa",
    "Realza tu belleza con los servicios de maquillaje de Bella Pausa. Descubre estilos naturales, looks glam y opciones para ocasiones especiales.",
  ],
  "manicure.astro": [
    "Manicure y diseños de uñas | Bella Pausa",
    "Conoce los servicios de manicure de Bella Pausa: cuidado de uñas, esmaltado semipermanente y diseños personalizados para expresar tu propio estilo.",
  ],
  "servicios.astro": [
    "Servicios y precios | Bella Pausa",
    "Conoce los servicios de maquillaje social, manicure y nail art de Bella Pausa. Consulta precios, horarios y disponibilidad antes de reservar tu cita.",
  ],
  "contacto.astro": [
    "Contacto y reservas | Bella Pausa",
    "Contacta con Bella Pausa para reservar tu cita de maquillaje o manicure, consultar nuestros servicios y comunicarte directamente por WhatsApp.",
  ],
};
let config = read("astro.config.mjs");
if (/^\s*site\s*:/m.test(config)) {
  if (!/^([ \t]*)site\s*:\s*["'][^"'\n]+["']\s*,?/m.test(config))
    fail("No se pudo reconocer la linea site. Revisala manualmente.");
  config = config.replace(
    /^([ \t]*)site\s*:\s*["'][^"'\n]+["']\s*,?/m,
    `$1site: ${JSON.stringify(domain)},`,
  );
} else {
  if (!/defineConfig\(\s*\{/.test(config)) fail("No se pudo reconocer defineConfig.");
  config = config.replace(/defineConfig\(\s*\{/, `$&\n  site: ${JSON.stringify(domain)},`);
}
write("astro.config.mjs", config);

let layout = read("src/layouts/Layout.astro");
if (!/<title>\s*\{title\}\s*<\/title>/.test(layout))
  fail("No se encontro el title del Layout. No se realizaron cambios.");
if (!/\bconst\s+urlPagina\s*=/.test(layout)) {
  const end = layout.indexOf("\n---", 3);
  if (end === -1) fail("No se encontro el final del frontmatter de Layout.");
  layout =
    layout.slice(0, end) +
    "\nconst urlPagina = new URL(Astro.url.pathname, Astro.site).href;" +
    layout.slice(end);
}
if (!/rel=["']canonical["']/.test(layout)) {
  layout = layout.replace(
    /<title>\s*\{title\}\s*<\/title>/,
    '$&\n    <link rel="canonical" href={urlPagina} />',
  );
}
if (!/name=["']description["']/.test(layout)) {
  layout = layout.replace(
    /<title>\s*\{title\}\s*<\/title>/,
    '<meta name="description" content={description} />\n    $&',
  );
}
const ogTags = [
  ["og:title", '<meta property="og:title" content={title} />'],
  ["og:description", '<meta property="og:description" content={description} />'],
  ["og:url", '<meta property="og:url" content={urlPagina} />'],
  ["og:type", '<meta property="og:type" content="website" />'],
  ["og:site_name", '<meta property="og:site_name" content="Bella Pausa" />'],
];
const canCreateOg = exists("public/og.jpg") || exists("src/assets/portada-bella-pausa.jpg");
if (canCreateOg) {
  ogTags.push([
    "og:image",
    '<meta property="og:image" content={new URL("/og.jpg", Astro.site).href} />',
  ]);
  if (!/name=["']twitter:card["']/.test(layout)) {
    layout = layout.replace(
      /<title>\s*\{title\}\s*<\/title>/,
      '<meta name="twitter:card" content="summary_large_image" />\n    $&',
    );
  }
}
for (const [key, tag] of ogTags) {
  if (!layout.includes(`property="${key}"`) && !layout.includes(`property='${key}'`)) {
    layout = layout.replace(/<title>\s*\{title\}\s*<\/title>/, `${tag}\n    $&`);
  }
}
// Solo actualizar el favicon de la plantilla original, no uno ya personalizado.
const genericIcon = exists("public/favicon.svg") && read("public/favicon.svg").includes("#ffd400");
if (genericIcon && exists("src/assets/bella-pausa-logo.png")) {
  layout = layout.replace(
    /<link\s+rel="icon"\s+type="image\/svg\+xml"\s+href="\/favicon\.svg"\s*\/>/,
    '<link rel="icon" type="image/png" href="/bella-pausa-icon.png" />',
  );
}
write("src/layouts/Layout.astro", layout);

for (const [file, [title, baseDescription]] of Object.entries(pages)) {
  const name = `src/pages/${file}`;
  if (!exists(name)) fail(`Falta ${name}. No se realizaron cambios.`);
  let content = read(name);
  let description = baseDescription;
  if (file === "manicure.astro" && /simulador|simula(?:r|ción)|Simulador/i.test(content)) {
    description =
      "Descubre el manicure de Bella Pausa, explora diseños y tonos de esmalte y encuentra inspiración para tus uñas con nuestro simulador virtual.";
  }
  const match = content.match(/<Layout\b[^>]*>/s);
  if (!match) fail(`No se encontro Layout en ${name}. No se realizaron cambios.`);
  let tag = match[0];
  if (!/\btitle\s*=\s*(["'])[^]*?\1/.test(tag)) fail(`No se pudo reconocer el title en ${name}.`);
  tag = tag.replace(/\btitle\s*=\s*(["'])[^]*?\1/, `title=${JSON.stringify(title)}`);
  if (/\bdescription\s*=\s*(["'])[^]*?\1/.test(tag)) {
    tag = tag.replace(
      /\bdescription\s*=\s*(["'])[^]*?\1/,
      `description=${JSON.stringify(description)}`,
    );
  } else if (/\bdescription\s*=/.test(tag)) {
    fail(`La descripcion de ${name} usa una expresion. Revisala manualmente.`);
  } else {
    tag = tag.replace(/>$/, `\n  description=${JSON.stringify(description)}\n>`);
  }
  write(name, content.replace(match[0], tag));
}

write("public/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${domain}/sitemap-index.xml\n`);
if (!exists("public/_headers"))
  write(
    "public/_headers",
    `/*\n  X-Frame-Options: DENY\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n  Strict-Transport-Security: max-age=31536000\n`,
  );
else console.log("Ya existe public/_headers: se conserva; revisa sus cabeceras con el manual.");
if (!exists("src/pages/404.astro"))
  write(
    "src/pages/404.astro",
    `---
import Layout from "../layouts/Layout.astro";
import Contenedor from "../components/ui/Contenedor.astro";
import Boton from "../components/ui/Boton.astro";
---

<Layout
  title="Página no encontrada | Bella Pausa"
  description="La página que buscas no está disponible. Regresa al inicio de Bella Pausa y descubre nuestros servicios de maquillaje, manicure y cuidado personal."
>
  <section class="py-24 text-center md:py-32">
    <Contenedor>
      <p class="text-sm tracking-widest uppercase">Error 404</p>
      <h1 class="mt-4 text-5xl md:text-7xl">Esta página no existe</h1>
      <p class="mt-6 text-lg">A veces necesitamos una pequeña pausa para encontrar el camino correcto.</p>
      <div class="mt-10">
        <Boton href="/">Volver al inicio</Boton>
      </div>
      <p class="mt-8 italic">Tu estilo, tu momento.</p>
    </Contenedor>
  </section>
</Layout>
`,
  );
for (const [name, content] of pending) {
  if (!exists(name) || read(name) !== content) {
    fs.writeFileSync(path.join(root, name), content, "utf8");
    console.log("Actualizado:", name);
  }
}
if (canCreateOg && !exists("public/og.jpg"))
  fs.copyFileSync(
    path.join(root, "src/assets/portada-bella-pausa.jpg"),
    path.join(root, "public/og.jpg"),
  );
if (
  genericIcon &&
  exists("src/assets/bella-pausa-logo.png") &&
  layout.includes("/bella-pausa-icon.png") &&
  !exists("public/bella-pausa-icon.png")
)
  fs.copyFileSync(
    path.join(root, "src/assets/bella-pausa-logo.png"),
    path.join(root, "public/bella-pausa-icon.png"),
  );
console.log(
  "\nDominio:",
  domain,
  "\nAhora ejecuta: npx astro add sitemap --yes\nDespues: npm run verificar\nRevisa los cambios antes de Commit y Sync Changes.",
);
