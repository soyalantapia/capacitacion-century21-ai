# XNOD Activate — Century 21

Landing privada de venta de **XNOD Activate**: activación de IA de 2 horas para inmobiliarias de la red Century 21.
USD 750 · una sola vez · CTA directo a WhatsApp.

> Es una **propuesta de XNOD** co-brandeada para la red Century 21 (no es material oficial de Century 21).
> Pieza de **cierre**, no de atracción: se envía por DM a inmobiliarias/franquiciados ya calificados.
> `noindex,nofollow` activo en `index.html` (pieza privada con marca de un tercero).

## Stack

- React 18 + Vite
- Inline styles (sin Tailwind)
- Google Fonts: Poppins
- Paleta Century 21 ("Relentless"): dorado champagne `#BEAF88` + negro `#121212`

## Desarrollo

```bash
npm install
npm run dev          # http://localhost:5174
```

## Build

```bash
npm run build        # genera dist/
npm run preview      # sirve dist/ local
```

## Deploy

GitHub Pages vía script (build con base path `/capacitacion-century21-ai/` + push a rama `gh-pages`):

```bash
./scripts/deploy.sh "descripción del cambio"
```

URL productiva: https://soyalantapia.github.io/capacitacion-century21-ai/

## Estructura

```
src/
├── main.jsx          # entry point
├── App.jsx           # wrapper
└── LandingPage.jsx   # componente principal (todas las secciones + objeto C = paleta)
```

## Notas

- WhatsApp configurado a `+54 9 11 5459 6266` en `src/LandingPage.jsx` (constante `WHATSAPP_BASE`).
- Wordmark `CENTURY 21` y logo `XNOD` recreados en los componentes `Wordmark` y `XnodLogo`.
- Precio USD 750; add-on de cobertura audiovisual (fotógrafo + filmaker) +USD 200.
- Testimoniales reales (CUCICBA, CPI, Unión de Parlamentarios, Instituto Cervantes): las citas de
  CUCICBA y CPI están adaptadas al foco inmobiliario. **Alan debe validar los retoques antes de publicar.**
- Los clientes citados (Mercedes-Benz, Banco de Panamá, Isuzu) vienen de la landing base de XNOD:
  **confirmar con Alan el permiso de uso de esas marcas antes de publicar.**
