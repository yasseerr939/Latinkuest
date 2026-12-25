# LatinKuest
Proyecto educativo gratuito. HTML/CSS/JS sin dependencias, sin rastreadores ni publicidad. Mantiene la clave de progreso de v2 cuando el navegador conserva el mismo origen; para cambiar de origen, exportar/importar JSON.
## Ejecutar localmente
Desde esta carpeta: `python3 -m http.server 8000`. Abrir http://localhost:8000. La PWA requiere HTTPS o localhost. No hace falta instalar paquetes.
## Publicar
Repositorio independiente `latinkuest`. En Cloudflare Pages, importar el repositorio GitHub, rama main, framework None, sin compilación (exit 0), directorio de salida . (raíz). La URL prevista es https://latinkuest.pages.dev/. Confirmar el enlace real y ajustar canonical, OpenGraph, robots y sitemap si se cambia el alojamiento. 
## Antes del lanzamiento comercial
Confirmar titular legal, canal privado de contacto y datos exigibles. La sección de información describe la beta, no sustituye una revisión jurídica. No activar anuncios, analítica ni cuentas hasta revisar la privacidad y las obligaciones aplicables. No incluir datos personales no confirmados en el repositorio.
## Actualizaciones
Cambiar VERSION de sw.js cada vez que se cambien archivos precargados. Los archivos en Cache Storage se actualizan por versión; el progreso local es independiente. Los iconos son SVG escalables; comprobar instalación por plataforma.

## Pruebas
Ejecutar `node test.cjs` para comprobar 51 lecciones, respuestas, diagnóstico, repaso, tienda, inventario, misiones y ajustes con un DOM simulado. No sustituye una prueba visual ni la instalación real de PWA.

## Material académico
Más de 1.000 entradas de vocabulario de estudio (incluye lemas, formas y homónimos; no son 1.000 lemas distintos certificados). Definiciones españolas originales, en revisión editorial. Se han contrastado muestras con Lewis & Short (1879), consultable en https://cld.bbaw.de/ y https://atlas.perseus.tufts.edu/.
Textos clásicos: César, De bello Gallico I.1; Cicerón, Pro Archia 16 y De officiis I.22; Séneca, Epistulae morales 1.1 y 1.3. Originales de dominio público, traducciones y preguntas propias. Los fragmentos se han contrastado con ediciones de texto latino en The Latin Library. Solo se incluyen los extractos elegidos, no obras enteras.
Scriptorium imprime hojas A4 con el diálogo de impresión del navegador. Se pueden guardar como PDF sin transmitir datos.
