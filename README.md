# Stats Soccer

Feed de dashboards de datos de futbol. Sitio estático, sin build.

## Agregar un post

1. Crea una carpeta con el nombre del post (por ejemplo `premier-league/`) con su `index.html` y sus datos en JSON.
2. En `index.html` de la raíz copia un `<article class="post">` y ponlo hasta arriba con título, fecha, texto y enlaces nuevos.
3. Si la página del post acepta `?feed`, esa es la versión corta que se ve en el feed.
4. Pon una `portada.jpg` de 1200×630 en la carpeta del post: es la imagen que sale al compartir el link (`og:image`). La del inicio usa la portada del post más nuevo.

`assets/dash.js` carga los JSON; `assets/site.css` tiene los estilos del sitio.
