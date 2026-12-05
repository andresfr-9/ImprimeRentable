# ImprimeRentable — versión 1.0

Web estática en español para herramientas prácticas de impresión 3D. No requiere servidor, base de datos, dependencias ni compilación.

## Archivos

- `index.html`: portada, navegación, secciones y calculadora.
- `styles.css`: diseño adaptable a móviles.
- `app.js`: lógica de la calculadora y menú móvil.
- `assets/logo.svg`: logotipo vectorial.
- `assets/printer.svg`: ilustración vectorial de la portada.

## Probar en local

Abre `index.html` en un navegador moderno. Para probar la copia al portapapeles de forma fiable, sirve la carpeta con un servidor local (por ejemplo, la extensión Live Server de VS Code).

## Publicar gratis en Cloudflare Pages

1. Crea una cuenta gratuita en GitHub y un repositorio nuevo, por ejemplo `imprimerentable`.
2. Sube el contenido de esta carpeta a la raíz del repositorio (no subas la carpeta contenedora como subcarpeta).
3. En Cloudflare, entra en **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
4. Selecciona el repositorio.
5. Configura:
   - Framework preset: **None**
   - Build command: dejar vacío
   - Build output directory: `/` (raíz del repositorio)
6. Pulsa **Save and Deploy**. Cloudflare asignará una dirección `*.pages.dev` si está disponible.

También se puede publicar con la opción de carga directa de archivos estáticos de Cloudflare Pages, si está disponible en el panel de la cuenta.

## Lógica de la calculadora

La dimensión nominal se interpreta como la dimensión de referencia del eje o pieza insertada. La holgura se introduce **por lado**. La holgura diametral es dos veces la holgura por lado.

- Ajustes con holgura: `agujero = eje + 2 × holgura por lado`.
- Interferencia: `agujero = eje − 2 × interferencia por lado`.
- Si se selecciona el agujero como referencia, el eje se calcula a partir de él; si se selecciona el eje, se calcula el agujero.

Los valores predefinidos son orientativos, no tolerancias normalizadas ni recomendaciones universales. El usuario debe validar con probetas impresas en su propia máquina, material y orientación.

## Antes de publicar

- Añadir páginas legales y de privacidad si se incorporan analítica, afiliación, formularios o publicidad.
- Verificar manualmente las fórmulas con probetas y calibres.
- Añadir contenido original y revisado antes de solicitar monetización.

## Coste

El código no requiere servicios de pago. Cloudflare Pages y GitHub ofrecen opciones gratuitas sujetas a sus condiciones y límites vigentes. No incluye dominio propio.
