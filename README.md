# Casa con jardín en San Luis

Sitio de la casa en alquiler en San Luis. React + Vite, sin backend.

## Para correrlo
    npm install
    npm run dev      # desarrollo
    npm run build    # genera dist/ (Vercel lo hace solo)

## Qué completar antes de publicar
1. `src/data/casa.js`: `whatsapp` (549 + código de área + número, sin + ni espacios). Mientras esté en null, los botones llevan a Airbnb.
2. Mismo archivo: `nombre` (el nombre corto que se ve arriba), coordenadas del `mapa`, tarifas y condiciones.
3. `index.html`: reemplazá `TU-DOMINIO` en `og:image` por la URL final.
4. Fotos: `src/data/fotos.js`.
