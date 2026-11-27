# Invitación de boda · Mariana & Manuel · versión 3.0

Hecha con **React + Vite + Tailwind CSS + Framer Motion** (y Lenis para el scroll suave en computadora).

## Qué hay en este zip

| Carpeta | Para qué |
|---|---|
| `repo/` | El proyecto listo para GitHub, con publicación automática (GitHub Actions). |
| `sitio/` | La invitación ya compilada, por si alguna vez quieres subirla sin GitHub Actions. |

## Publicar con GitHub Actions (recomendado)

1. Sube **el contenido de la carpeta `repo/`** a la raíz del repositorio, incluida la carpeta `.github`.
2. *Settings → Pages → Source* → **GitHub Actions**.
3. Cada vez que subas un cambio a `main`, la invitación se vuelve a compilar y publicar sola.
   También puedes correrlo a mano: *Actions → Publicar invitación → Run workflow*.

## Cambiar datos (fecha, WhatsApp, lugares, canción)

Edita **`public/config.js`** en GitHub (lápiz ✏️ → *Commit*). GitHub Actions vuelve a publicar solo.

## Nombre del invitado en el sobre

Agrega `?para=` al final del enlace: `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/?para=Familia%20Pérez`

## Vista previa en WhatsApp

En `index.html` cambia `TU-USUARIO` y `TU-REPOSITORIO` en `og:image` y `og:url`.

## Secciones

Todas viven en una sola página (por eso la canción nunca se corta):

`#/` sobre · `#/inicio` collage · `#/detalles` · `#/rsvp` · `#/historia` · `#/revelar`

## Editar el diseño en tu computadora (opcional, requiere Node.js 20+)

```
npm install
npm run dev      # vista en vivo
npm run build    # genera dist/
```

Componentes en `src/components/`: `Sobre`, `Inicio` (sobre abierto, mesa del collage, cierre), `Detalles`, `RSVP`, `Historia`, `Revelar`.

## Publicar sin GitHub Actions (alternativa)

Sube el contenido de `sitio/` a la raíz del repositorio y en *Settings → Pages* elige *Deploy from a branch → main / (root)*.
En ese caso los datos se cambian en `config.js` (en la raíz).
