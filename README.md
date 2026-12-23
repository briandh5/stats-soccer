# Stats Soccer

Feed de dashboards de datos de futbol. Sitio estático, sin build.

## Agregar un post

1. Crea una carpeta con el nombre del post (por ejemplo `premier-league/`) con su `index.html` y sus datos en JSON.
2. En `index.html` de la raíz copia un `<article class="post">` y ponlo hasta arriba con título, fecha, texto y enlaces nuevos.
3. Si la página del post acepta `?feed`, esa es la versión corta que se ve en el feed.

`assets/dash.js` carga los JSON; `assets/site.css` tiene los estilos del sitio.
