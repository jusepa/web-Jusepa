---
name: publicar
description: Revisa el sitio, muestra los cambios y los publica en jusepa.cl cuando el usuario aprueba.
argument-hint: "[resumen del cambio]"
disable-model-invocation: true
---

# Publicar en jusepa.cl

Resumen dado por el usuario: $ARGUMENTS

Un push a `main` publica el sitio en vivo a través de Vercel.

1. **Estado.** Ejecuta `git status`, `git fetch` y `git diff`. Si no hay cambios, dilo y termina. Si la rama remota tiene commits nuevos, intégralos con `git pull --ff-only`; si falla, detente y explica.
2. **Revisión.** Ejecuta `node .claude/hooks/check-site.mjs --manual`. Si hay problemas, corrígelos antes de seguir. Revisa también que `MODO_VISTA` siga en `false`: en `true`, el formulario simula enviar y las cotizaciones se pierden.
3. **Sitemap.** Si cambió `index.html`, pon la fecha de hoy en `<lastmod>` de `sitemap.xml` (AAAA-MM-DD).
4. **Aprobación.** Muestra en lenguaje simple qué cambió, la lista de archivos y el mensaje de commit propuesto, en español y corto (ejemplo: `Casa CB: nuevas fotos de cocina`). Señala todo archivo que no parezca del sitio. **Espera un sí explícito.**
5. **Publicar.** Agrega solo los archivos aprobados, por su nombre (nunca `git add .`), haz el commit y `git push origin main`. Nunca uses `--force`.
6. **Confirmar.** Si el servidor Vercel está conectado, comprueba que la publicación terminó bien. Si falló, muestra el error. Si no está conectado, pide al usuario que revise https://www.jusepa.cl en un par de minutos.

No envíes el formulario de cotización para probar: manda un correo real al estudio.
