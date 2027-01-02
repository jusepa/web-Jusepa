# Sitio de JUSEPA Estudio (www.jusepa.cl)

Sitio de un estudio de interiorismo en el sur de Chile. Busca que personas que construyen o remodelan su casa pidan una cotización.

Este repositorio es público: no escribas aquí datos privados, claves ni información de clientes.

## Cómo está hecho
- Una sola página: `index.html`, con estilos y scripts adentro. Sin compilación ni dependencias.
- Tailwind desde CDN, más clases propias con prefijo `je-`.
- Las imágenes están en la raíz del repositorio.
- Un push a `main` publica en vivo a través de Vercel. Hazlo solo con aprobación, con `/publicar`.

## Galerías
Cada proyecto vive en tres lugares que deben coincidir: su `<article>`, la lista `galleries` y `projectLinks`. Las galerías se abren por su número de posición, así que las nuevas van siempre al final. Para agregar proyectos usa el skill `agregar-proyecto`.

Los enlaces `#casa-cb`, `#cotizar`, etc. pueden estar compartidos en redes: no cambies esos `id`.

## Estilo visual
- Títulos en Playfair Display; textos en Inter.
- Colores: `#121212` (oscuro), `#F4F4F4` (gris claro), `#8C8C8C` (acento), blanco.
- Estética editorial: mucho aire, líneas finas, portadas en grises que toman color al pasar el cursor.
- Revisa todo cambio visual a 390 px y a 1440 px de ancho.

## Textos
- En español de Chile, tratando al visitante de usted ("Cotice su proyecto", "Cuéntenos").
- Sobrios y concretos. No inventes datos, premios, materiales ni autores.
- El nombre se escribe JUSEPA® Estudio.
- Contacto: jusepaestudio@gmail.com. No publiques ninguna dirección del estudio; si hace falta ubicación, "sur de Chile".

## Cuidado
- El formulario `#cotizar` envía correos reales. No lo envíes en pruebas.
- `MODO_VISTA` debe quedar en `false`.
- No borres imágenes que parezcan sin uso sin preguntar: pueden estar enlazadas desde fuera.

## Revisar
`node .claude/hooks/check-site.mjs --manual` revisa imágenes, textos alternativos y galerías. También corre solo después de cada edición de `index.html`.
