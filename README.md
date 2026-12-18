# Portafolio · Martín Arriagada

**Desarrollador web y administrador de sistemas.** Este repositorio es el código de mi portafolio personal.

🔗 **Demo en vivo:** [portfolio-marriagada.netlify.app](https://portfolio-marriagada.netlify.app)

Si has llegado aquí desde la web, gracias por la visita. Abajo explico cómo está pensado y construido.

---

## La idea

Quería que mi portafolio fuera fácil de leer para alguien que busca perfiles, y que además tuviera algo de mí. Me gustan mucho los videojuegos, así que lo diseñé como **el menú principal de un juego moderno**: un índice grande a la izquierda, una opción seleccionada que se ilumina y un panel de contenido que cambia al elegir una sección.

La metáfora se queda en la interfaz. Las secciones tienen nombres normales (Perfil, Trayectoria, Stack Técnico, Proyectos, Certificaciones) y el contenido está escrito como un CV, no como una ficha de personaje.

## Qué tiene

- **Navegación con teclado:** `↑` `↓` para moverte por el menú, `Enter` para entrar en una sección y `Esc` para volver. Con ratón o en el móvil también funciona.
- **Transiciones entre secciones:** el nombre de la portada se convierte en la barra lateral al navegar, y el contenido aparece sin recargar la página.
- **Tres idiomas:** español, catalán e inglés, cada uno con sus propias URLs (`/trayectoria`, `/ca/trajectoria`, `/en/career`).
- **Ambientación:** grano de película, viñeta y una luz ámbar que cambia de posición según la sección activa. La animación de entrada solo se reproduce en la primera visita.
- **CV descargable** y contacto directo desde la esquina superior.
- **Adaptado a móvil:** el menú lateral pasa a ser una barra superior que se desplaza en horizontal.
- **Accesibilidad:** enlace para saltar al contenido, etiquetas ARIA, foco visible y respeto de `prefers-reduced-motion`.

## Diseño

| | |
| :-- | :-- |
| **Paleta** | Carbón `#121211` con acento ámbar `#e08e35` |
| **Tipografías** | Chakra Petch (títulos y menú), IBM Plex Sans (texto), JetBrains Mono (etiquetas y teclas) |
| **Iconos** | Logos SVG reales de cada tecnología, con variantes para fondo claro u oscuro |

## Tecnologías

- **[Astro](https://astro.build)**: genera un sitio 100 % estático, una página por idioma y sección. Usa View Transitions para navegar entre ellas.
- **TypeScript**: tipa los datos del portafolio, así que si a una traducción le falta un campo, el editor lo marca como error.
- **Tailwind CSS v4**: estilos y tokens de diseño (colores y fuentes) definidos con `@theme`.
- **Netlify**: despliegue automático con cada push a `main`.

No usa ningún framework de JavaScript en el cliente. La interactividad (teclado, intro, cambio de idioma) es JavaScript ligero dentro de los componentes de Astro.

## Cómo está organizado

Todo el contenido está separado de la presentación. Para cambiar un texto, un proyecto o una traducción solo hay que tocar un archivo de datos:

```text
src/
├── data/         Contenido del portafolio: es.ts, ca.ts, en.ts y datos comunes
├── config/       Idiomas, secciones del menú y sus rutas
├── layouts/      Estructura del menú, HUD y navegación con teclado
├── components/   Una tarjeta o sección por cada bloque de contenido
├── lib/          Detección automática de iconos y del CV por idioma
└── pages/        Una ruta dinámica que genera todas las páginas
```

Algunas decisiones que me gustan del resultado:

- **Una sola ruta para todo.** `[...path].astro` genera cada combinación de idioma y sección a partir de la configuración del menú.
- **Iconos sin configurar.** Basta con añadir `nombre-de-la-tecnologia.svg` a `public/icons/tech/` para que aparezca el logo. Si una tecnología no tiene icono, se muestra su nombre.
- **El CV es opcional por idioma.** Si no existe el PDF del idioma actual se ofrece el de español, y si no hay ninguno el botón no aparece.

## Sobre mí

Tengo un perfil híbrido entre el desarrollo web full-stack y la administración de sistemas con enfoque en ciberseguridad. Terminé el CFGS de **Administración de Sistemas Informáticos en Red (Ciberseguridad)** y ahora estoy cursando **Desarrollo de Aplicaciones Web** en el INS Baix Camp (Reus).

Otros proyectos míos:

- **[Orbit Arena](https://github.com/martingu36/orbit-arena)**: shooter multijugador en tiempo real para navegador (TypeScript, Colyseus, PixiJS).
- **[Lysto](https://github.com/space206/lysto)**: listas de la compra compartidas con registro de tickets y estadísticas de gasto (Laravel, React).

## Contacto

- 🌐 [portfolio-marriagada.netlify.app](https://portfolio-marriagada.netlify.app)
- 💼 [LinkedIn](https://linkedin.com/in/martinarriagada)
- 🐙 [GitHub](https://github.com/martingu36)
