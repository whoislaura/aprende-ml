# Aprende Machine Learning en Español

[Abrir en GitHub Pages](https://whoislaura.github.io/aprende-ml/)

Web independiente sobre el libro de Juan Ignacio Bagnato. Presenta el libro, un laboratorio interactivo, una guía de seis temas, tres aprendizajes ilustrados y la compra externa.

## Ejecución

Se probó con Node.js 24 y npm 11. Desde la raíz del proyecto ejecuta

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

Abre [la web local](http://127.0.0.1:5173). Para compilar y revisar la versión estática ejecuta `npm run build` y después `npm run preview`. El contenido de `dist` se sirve por HTTP en la raíz del dominio. No se requieren claves ni servidor de aplicación.

## Mantenimiento

- `src/book.ts` reúne título, autor, portada, precios, enlaces, guía y contenidos. La guía organiza temas del libro y conserva un enlace al índice de Leanpub.
- `src/main.tsx` contiene la navegación, la presentación del libro, el índice, el diálogo nativo y la selección de país. `src/style.css` controla la cuadrícula, el contraste y el movimiento reducido.
- `src/kmeans.ts` genera 135 puntos y calcula las asignaciones por distancia euclídea y las medias de tres grupos. Conserva el centro anterior de un grupo vacío. Se detiene al estabilizarse las etiquetas, con un límite de 100 iteraciones. `src/Lab.tsx` representa esos pasos en SVG. Pausar conserva la posición entre fotogramas. Reiniciar conserva los datos. Generar nuevos datos sustituye el conjunto.
- Para añadir papel en otro mercado, verifica título, autor e ISBN 9788409258161 en la tienda local y añade la URL a `stores`. Cambiar de país restablece la edición digital. Los precios y envíos de papel se consultan en el distribuidor.

## Fuentes y límites

La [ficha de Leanpub](https://leanpub.com/aprendeml) ofrece el libro digital desde 0 USD y muestras en [PDF](https://leanpub.com/aprendeml/sample.pdf) y [EPUB](https://leanpub.com/aprendeml/sample.epub). El navegador decide si abre o guarda el archivo. Se comprobaron las dos respuestas HTTP 200 y sus tipos de archivo. No se redistribuyen las muestras.

Se verificaron las fichas de [México](https://www.amazon.com.mx/dp/8409258161) y [Estados Unidos](https://www.amazon.com/dp/8409258161). Amazon España respondió 503, por lo que queda fuera del selector. Para los demás países se ofrece la edición digital. Los enlaces y condiciones de terceros pueden cambiar. La página no procesa pagos ni guarda pedidos. Una futura venta directa requeriría un acuerdo de distribución y un servicio de pago independiente.

El [archivo de cubierta de Leanpub](https://d2sofvawe08yqg.cloudfront.net/aprendeml/s_hero2x) se conserva en `public/portada2.jpg`. La cubierta pertenece a sus titulares. Confirmar el permiso de uso antes de difundir la web. El favicon, los gráficos y la composición son propios. Inter y Space Grotesk se sirven localmente desde Fontsource. La textura de papel de `public/canto.jpg` se generó con la herramienta integrada ImageGen y se convirtió a JPEG. Se usó la siguiente instrucción.

> Product photography texture for a CSS paperback mockup. Extreme macro of the cut page edges of a closed book, seen exactly straight on perpendicular to the fore-edge. Hundreds of compressed fine parallel horizontal paper layers running left to right edge to edge, subtle irregular fibres. Entire rectangular frame filled by the creamy pale ivory page edges alone. Neutral studio light, no background, no cover, no text, no objects, no perspective. Landscape.

## Pruebas reproducibles

Con Node 24 ejecuta `npm test` para comprobar medias, proximidad y repetibilidad en 50 conjuntos. Con Vite en el puerto 5173, ejecuta `node tests/browser.mjs` desde otra terminal. Usa Chrome de Windows si está instalado en su ubicación habitual. En otros entornos instala Chromium mediante `npx playwright install chromium`.

Playwright guarda en `capturas` las vistas de inicio, página completa, pausa, resultado, índice, muestra y edición impresa a 1440, 768 y 390 px. Comprueba la consola, el ancho, navegación, perspectiva, movimiento reducido, pausa y reanudación, reinicio y nuevos datos, desplegables, foco del diálogo y el cambio de región. No efectúa compras. Las pruebas usan tamaños emulados en Chromium, no dispositivos físicos.

## GitHub Pages

La web se sirve desde la carpeta `docs` de la rama `main`. Para publicar cambios, ejecuta `npm run pages` y sube el código y la carpeta actualizada en el mismo commit. La compilación usa la ruta `/aprende-ml/`. Para otro nombre de repositorio, actualiza el parámetro `--base` del script en `package.json`.

