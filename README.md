# web-gift

Regalo digital de fin de año. HTML, CSS y JavaScript con Vite, sin servidor ni base de datos.

## Ponerlo en marcha

Requiere Node 22.

```bash
npm install
npm run dev
```

La terminal muestra también una dirección de red (`http://192.168…`) para abrirlo desde un móvil conectado a la misma wifi.

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor local |
| `npm run build` | Genera la web en `dist/` |
| `npm run preview` | Sirve `dist/` para revisarlo |
| `npm test` | Comprueba la cuenta atrás y la hora de Madrid |
| `npm run art` | Vuelve a generar las ilustraciones (necesita Chrome y `cwebp`) |

## Probar la medianoche

Solo funciona con `npm run dev`; en la web publicada este parámetro no existe.

- `http://localhost:5173/?faltan=10`: faltan 10 segundos y salta la transición.
- `http://localhost:5173/?faltan=0`: como si se abriera ya en 2027. La transición salta al llegar al final.

La fecha está en `src/clock.js` (1 de enero de 2027, 00:00, calculada con la zona `Europe/Madrid`). Usa el reloj del dispositivo: no es un sistema de seguridad, y los textos finales se pueden leer en el código de la página.

## La secuencia de medianoche

1. **Fuegos artificiales:** el cielo se oscurece y empieza el espectáculo. Al tocar la pantalla se lanza otro fuego. Dura unos 15 segundos, y se alarga si ella sigue tocando.
2. **El ramo:** se enciende una farola y aparecen las flores y la frase. Espera a que ella pulse «Continuar».
3. **El mensaje:** el texto final, en la propia página.
4. **El último secreto:** el sobre con la nota.

A partir de esa hora la web se abre siempre desbloqueada. La secuencia se puede repetir desde la portada y desde el final.

## Nuestra máquina del tiempo

Cuando ella ya ha visto la sorpresa, bajo el sobre secreto aparece el acceso al capítulo anterior. Es la misma página de antes de medianoche, no una copia:

- La carta vuelve a estar cerrada y la cuenta atrás revive el último minuto. Empieza al llegar a esa sección y se detiene si sale de ella.
- Al llegar a cero se repite la medianoche y se vuelve al presente. También se vuelve con «Volver al presente».
- El desbloqueo depende solo de la fecha. `localStorage` guarda únicamente qué capítulo se estaba viendo, y se ignora antes de medianoche.

Para probarlo: `http://localhost:5173/?faltan=0`. Los viajes están en `src/components/time-machine.js`.

## Personalizar la secuencia

| Qué | Dónde |
| --- | --- |
| Textos de las escenas | `index.html` |
| Duración | constantes al principio de `src/components/midnight.js` |

## Personalizar

| Qué | Dónde |
| --- | --- |
| Textos, carta y mensaje final | `index.html` |
| Fotos, pies de foto y descripciones | `src/photos.js` |
| Colores | `src/styles/base.css` |
| Vídeo de YouTube de la canción | `src/components/player.js` |
| Ilustraciones | `art/` |

### Fotos

Para cambiar o añadir una foto:

1. Exporta cada foto a WebP con un lado largo de unos 1600 px: `cwebp -q 82 -metadata none -resize 1200 0 foto.jpg -o 01.webp`
2. Cópiala en `src/assets/photos/`.
3. Cambia el nombre del archivo en `src/photos.js`. Para añadir más, copia una línea.

La galería recorta la miniatura; al ampliarla se ve entera.

### Música

- Si hay un MP3 en `src/assets/audio/`, el reproductor lo usa.
- Si no lo hay, abre el vídeo oficial de YouTube dentro de la página.

El MP3 está excluido en `.gitignore`: la canción tiene derechos de autor y un repositorio público la distribuiría. Por eso la web publicada usa YouTube.

## Publicar en GitHub Pages

1. Crea un repositorio **público** vacío en la cuenta que quieras usar (con el plan gratuito, Pages lo exige).
2. En **Settings → Pages → Source**, elige **GitHub Actions**.
3. Sube el proyecto a la rama `main`. Usa el correo `noreply` de esa cuenta (GitHub → Settings → Emails) para no publicar el tuyo:

```bash
git init -b main
git config user.name "tu-usuario"
git config user.email "tu-correo-noreply-de-github"
git add .
git commit -m "Add New Year gift"
git remote add origin git@github.com:USUARIO/web-gift.git
git push -u origin main
```

La acción `Deploy` pasa los tests, compila y publica en `https://USUARIO.github.io/web-gift/`. Las rutas son relativas, así que funciona con cualquier nombre de repositorio.

La página lleva `noindex`, no tiene descripción ni datos para buscadores y el título es discreto. Aun así, cualquiera con el enlace, o que encuentre el repositorio, puede ver las fotos y la carta.
