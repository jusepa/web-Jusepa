---
name: agregar-proyecto
description: Agrega un proyecto nuevo al portafolio de jusepa.cl, o suma fotos a uno que ya existe. Úsalo cuando el usuario entregue fotos de una obra para subir al sitio.
argument-hint: "[nombre del proyecto] [carpeta con las fotos]"
---

# Agregar un proyecto al portafolio

Pedido: $ARGUMENTS

## 1. Reunir los datos
Mira cada foto antes de escribir nada. Pregunta, en un solo mensaje, lo que falte:
- Nombre del proyecto y tipo (Vivienda, Local comercial, Espacio social…)
- Ciudad, y si está en proceso
- Qué se hizo, en una frase
- Arquitecto o constructor a quien dar crédito, si corresponde
- Foto de portada, si no es evidente

No inventes materiales, lugares, autores ni servicios. No publiques la dirección de la obra ni el nombre completo del cliente. Avisa si en una foto se ve una persona, una patente, un número de casa o un documento.

## 2. Preparar las fotos
Nombre: `p-<proyecto>-<NN>-<que-se-ve>.jpg`, en minúsculas y sin tildes ni espacios. La portada es la 01. Ejemplo: `p-casa-cb-01-ventana-volcan.jpg`. Si el proyecto ya existe, sigue su numeración.

Las fotos van en la raíz del repositorio. No modifiques los originales:

```bash
node .claude/skills/agregar-proyecto/scripts/preparar-fotos.mjs . "/ruta/IMG_1.jpg=p-casa-x-01-fachada.jpg" "/ruta/IMG_2.jpg=p-casa-x-02-cocina.jpg"
```

La primera vez descarga una herramienta (sharp) fuera del repositorio.

## 3. Editar `index.html`
Haz los cambios en este orden. Entre uno y otro, el hook puede avisar de incoherencias: es normal mientras falten pasos; al final no debe quedar ninguna.

1. **`const galleries`**: agrega `{"t": "Nombre", "imgs": [["archivo.jpg", "Descripción"], …]}` **al final** de la lista. Nunca la insertes al medio ni reordenes: las secciones abren las galerías por su número de posición, empezando de 0.
2. **`const projectLinks`**: agrega `"slug-del-proyecto": N`, con el número de la galería nueva.
3. **`<article>`**: copia el último proyecto de la sección `#proyectos` y pégalo después. Cambia:
   - el comentario `<!-- Proyecto NN -->` y el número visible (`10`, `11`…)
   - `id="slug-del-proyecto"` y `openGallery(N)`
   - la columna: alterna entre `md:col-start-2` y `md:col-start-8`
   - portada, texto alternativo, título, línea de tipo y ciudad, y descripción
   - `Ver proyecto · X fotos`, con la cantidad real de la galería (`1 foto` en singular)

Para sumar fotos a un proyecto existente basta con agregarlas a su galería y corregir la cantidad en el botón.

## 4. Textos
- Tipo y ciudad: `Vivienda · Pucón, Chile`
- Descripción: una frase de 15 a 25 palabras, concreta, sobre materiales, luz y uso
- Texto alternativo: lo que se ve, sin "foto de" ni "imagen de"

## 5. Comprobar
```bash
node .claude/hooks/check-site.mjs --manual
```
Si está Playwright, sirve el sitio con `npx --yes serve -l 4173 .` y abre `http://localhost:4173/#slug-del-proyecto` a 390 px y a 1440 px de ancho: la galería debe abrirse sola y mostrar todas las fotos. Detén el servidor al terminar.

Muestra los textos al usuario para que los apruebe. No hagas commit ni push: para eso está `/publicar`.
