Actúa como un Senior Frontend Engineer y UI/UX Designer. Vamos a reconstruir desde cero el sitio web oficial de **codigosimple.dev** usando **React + Vite + Tailwind CSS** y **lucide-react** para iconos minimalistas (PROHIBIDO usar emojis en toda la interfaz).

### 1. Objetivo y Posicionamiento
Posicionar a **CodigoSimple** como un estudio de desarrollo web y software confiable que atiende negocios en toda Bolivia y clientes remotos.
- **REGLA ESTRICTA:** NO incluyas precios, tarifas fijas ni tablas de planes en ninguna sección del sitio. Todo llamado a la acción debe dirigir a solicitar una cotización personalizada por WhatsApp.

### 2. Migración del Portafolio Local
Antes de generar los datos del portafolio, inspecciona mi proyecto local ubicado en `/home/andoni/Projectos/React/andonidev`.
- Extrae los proyectos reales, títulos, descripciones, tecnologías y enlaces que ya están armados en ese portafolio.
- Intégralos en la sección `#portafolio` de este nuevo sitio, adaptando completamente las tarjetas y estilos a la nueva paleta visual de `codigosimple.dev`.

### 3. Identidad Visual y Paleta de Colores (obligatoria)
Replica el estilo oscuro, moderno y corporativo de nuestra nueva marca:
- **Fondos principales:** `#090f1d` (base), `#0c1425` (hero/gradientes), `#0f172a` (tarjetas con borde sutil `rgba(148, 163, 184, 0.22)`).
- **Textura de fondo:** Grilla geométrica sutil (`rgba(148, 163, 184, 0.05)`) + brillos radiales suaves en cian (`rgba(56, 189, 248, 0.16)`) y esmeralda (`rgba(16, 185, 129, 0.18)`).
- **Acentos:** Cian `#38bdf8` y Esmeralda `#34d399` / `#10b981` (para botones de WhatsApp, checks y badges).
- **Tipografía:** `Plus Jakarta Sans` (importada desde Google Fonts).
- **Estética:** Limpia, tipografía fuerte, mucho aire visual, diseño editorial/corporativo sin aspecto de plantilla genérica.

### 4. Datos Centralizados (`src/data/siteConfig.ts`)
Centraliza textos, servicios, proyectos y contacto en `src/data/siteConfig.ts`:
- **Marca:** `codigosimple.dev` (logo con icono `</>` en caja gradiente `#0284c7` a `#10b981`).
- **WhatsApp oficial:** `+591 60201706` (`https://wa.me/59160201706`).
- **Copyright:** `2026`.

### 5. Estructura y Secciones

1. **Navbar Sticky:**
   - Izquierda: Logo `</> codigosimple.dev`.
   - Centro: Enlaces suaves a `#servicios`, `#portafolio`, `#productos`, `#proceso`, `#faq`.
   - Derecha: Botón verde esmeralda `Cotizar por WhatsApp` con mensaje pre-llenado.
   - Menú hamburguesa funcional en móvil.

2. **Hero Section (2 columnas en escritorio):**
   - Badge superior: `Desarrollo Web y Software · Bolivia y Remoto`
   - H1: `Tu negocio necesita una página web profesional y rápida` (con gradiente cian-esmeralda en "página web profesional y rápida").
   - Subtítulo: `Diseñamos sitios web comerciales de alta velocidad y sistemas a medida enfocados en atraer clientes desde redes sociales y Google directo a tu WhatsApp.`
   - Botones CTA: Primario esmeralda (`Cotizar mi proyecto por WhatsApp`) y Secundario borde sutil (`Ver portafolio`).
   - Derecha: Mockup estilizado hecho con HTML/Tailwind (sin imágenes externas rotas) mostrando una vista previa de escritorio + celular de un sitio comercial moderno con botón de contacto.

3. **Servicios (`#servicios`) — 3 tarjetas sin precios:**
   - **01. Páginas Web Comerciales y Catálogos:** Sitios rápidos adaptados a celular y PC, catálogo de productos/servicios, mapa de ubicación y botón directo a WhatsApp. Ideal para negocios que buscan presencia inmediata.
   - **02. Sistemas Web a Medida:** Desarrollo Full Stack de plataformas administrativas, paneles de control, integraciones de pagos y automatizaciones según el flujo de cada empresa.
   - **03. Publicación, Rendimiento y Soporte:** Despliegue profesional con certificado SSL, optimización de velocidad y acompañamiento técnico continuo.
   - Cada tarjeta incluye un enlace limpio `Solicitar cotización →` que abre WhatsApp con un mensaje pre-llenado específico de ese servicio.

4. **Portafolio (`#portafolio`):**
   - Proyectos traídos y adaptados desde el repositorio local de `andoni.codigosimple.dev` (manteniendo sus links reales en producción y etiquetas de categoría/rubro).
   - Incluye al final un bloque discreto invitando a pedir demos por rubro vía WhatsApp.

5. **Productos Propios (`#productos`) — Autoridad técnica:**
   - Título: `Tecnología propia en producción`
   - Subtítulo: `Además de trabajar con clientes, diseñamos y operamos nuestras propias plataformas SaaS.`
   - 2 tarjetas destacadas:
     - **Simple Inventory (`https://inventory.codigosimple.dev`):** Plataforma SaaS multi-tenant para control de inventario y Kardex en tiempo real.
     - **Simple English (`https://english.codigosimple.dev`):** Aplicación interactiva de aprendizaje de inglés con historias en audio niveles A1 a B1.

6. **Proceso de Trabajo (`#proceso`) — 3 pasos numerados:**
   - `01. Diagnóstico y propuesta:` Nos cuentas sobre tu negocio por WhatsApp y definimos el alcance, diseño y tiempos exactos.
   - `02. Desarrollo ágil:` Construimos tu sitio o sistema priorizando velocidad de carga, diseño limpio y experiencia móvil.
   - `03. Revisión y lanzamiento:` Validas el resultado en vivo y publicamos tu proyecto listo para recibir clientes.

7. **Preguntas Frecuentes (`#faq`) — Acordeón interactivo:**
   - *¿En cuánto tiempo entregan una página web?* (Sitios comerciales y catálogos en pocos días; sistemas a medida según cronograma acordado).
   - *¿Cómo funcionan los pagos?* (Transferencia QR bancaria en Bolivia o pagos internacionales; se inicia con un anticipo del 50% y el saldo al entregar funcionando).
   - *¿Incluyen hosting y dominio?* (Ofrecemos opciones con alojamiento incluido o conexión a tu propio dominio `.com` / `.bo`).
   - *¿Puedo solicitar cambios o nuevas funciones después?* (Sí, brindamos soporte y cotizamos ampliaciones cuando tu negocio crezca).

8. **CTA Final + Footer (`2026`):**
   - Bloque de cierre: *"¿Listo para profesionalizar tu presencia digital?"* + botón grande a WhatsApp (`+591 60201706`).
   - Footer minimalista con navegación interna, `© 2026 CodigoSimple.dev`, y enlace discreto al perfil técnico (`https://andoni.codigosimple.dev`).
   - Botón flotante discreto de WhatsApp en la esquina inferior derecha.

### 6. Requisitos Técnicos
- Componentes modulares en `src/components/` (`Navbar`, `Hero`, `Services`, `Portfolio`, `Products`, `Process`, `FAQ`, `Footer`, `FloatingWhatsApp`).
- Meta tags SEO completos en `index.html` enfocados en desarrollo web y software en Bolivia, título `CodigoSimple.dev | Desarrollo Web y Software a Medida`.
- Verificar que `npm run build` compile limpio sin errores de TypeScript ni Vite, listo para despliegue estático.