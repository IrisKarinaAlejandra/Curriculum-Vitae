
# iris-astro-spa-morado-educativo

Single page de **Iris Karina Alejandra González Espinosa** con **Astro + Tailwind** y paleta **morado educativo**.  
Incluye navegación suave por secciones, ejemplo de **isla React**, formulario **Netlify Forms**, y configuración para desplegar en **Netlify** o **Vercel**.

## Uso rápido
```bash
npm install
npm run dev
npm run build
npm run preview
```

## Despliegue
**Netlify** (recomendado por el formulario): Build `npm run build`, Publish `dist/`.  
**Vercel**: Build `npm run build`, Output `dist/`. Cambia el `action` del `<form>` por Formspree o una función serverless si no usas Netlify.

## Datos personales
- Nombre: Iris Karina Alejandra González Espinosa
- Email: iris.gonzalez@jaliscoedu.mx
- WhatsApp: 333 815 4378
- Foto: `src/assets/iris-karina.jpg`

## Personalización
- Colores en `tailwind.config.mjs` (`colors.iris.*`).
- Tipografías/utilidades: `src/styles/global.css`.
- Secciones: `src/pages/index.astro` y componentes en `src/components/*`.

## Licencia
MIT
