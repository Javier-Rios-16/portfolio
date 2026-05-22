# Cómo montar esto en Framer

## Paso 0 — Fuente (una sola vez)
En Framer → Site Settings → Custom Code → HEAD, pega esto:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Inter:wght@300;400&display=swap" rel="stylesheet">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #080808; color: #f0ede8; }
  a { color: inherit; }
</style>
```

## Paso 1 — Crear cada componente
En Framer → panel izquierdo → Assets → Code → "+" (New file)

Crea 5 archivos y pega el contenido de cada .tsx:
1. Navigation.tsx
2. Hero.tsx
3. Marquee.tsx  
4. WorkGrid.tsx
5. Footer.tsx

## Paso 2 — Montar la página Home
- Crea una nueva página en blanco
- Arrastra desde Assets → Code cada componente en orden:
  Navigation → Hero → Marquee → WorkGrid → Footer
- Ponlos en stack vertical, ancho 100%

## Paso 3 — Publicar
Framer → top bar → Publish → te da URL tipo javierrios.framer.website

## URLs para Pinterest
- Web: https://javierrios.framer.website
- Privacy: https://javierrios.framer.website/privacy
