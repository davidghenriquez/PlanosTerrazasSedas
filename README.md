# Planos 3D · Terrazas de las Sedas (Alcalá de Henares)

Visor 3D interactivo (three.js) de viviendas de la promoción Terrazas de las Sedas, levantadas a partir de los planos comerciales en 2D.

Abre `index.html` desde un servidor web (por ejemplo, GitHub Pages o `python3 -m http.server`), porque las texturas de los planos se cargan desde `img/`.

## Viviendas

| Clave | Vivienda | Fuente |
|---|---|---|
| `p6a` | 3 dormitorios · Portal 6, 3ºA | Plano comercial P6 plantas 1-4 piso A (escala gráfica) |
| `p5d` | 2 dormitorios · Portal 5, piso D (plantas 1-4) | Plano P5-1-4-D de la web de la promoción (escala gráfica) |
| `p5be` | 2 dormitorios bajo con patio y jardín · Portal 5, Bajo E | Plano P5 planta 0 piso E (escala gráfica); patio y jardín tomados de la miniatura |
| `p8bb` | 2 dormitorios bajo con jardín · Portal 8, Bajo B | Plano P8 planta 0 piso B (escala gráfica); jardín tomado de la miniatura |
| `p5a14` | 2 dormitorios · Portal 5, piso A (plantas 1-4) | Plano P5 plantas 1-4 piso A (escala gráfica) |
| `p5a` | 2 dormitorios ático · Portal 5, 5ºA | Plano P5 planta 5 piso A (escala gráfica); terraza de 67,24 m² tomada de la miniatura del plano |
| `bajob` | 2 dormitorios bajo con jardín · Bajo B | Foto del plano impreso, corregida de perspectiva; escala sacada de las superficies de las estancias (sin escala gráfica) |
| `d4` | 4 dormitorios | Miniatura del dossier comercial, sin escala: aproximado |

Se puede abrir directamente una vivienda con `index.html#p5d`, `#d4` o `#p6a`.

## Funciones

- Desplegable para elegir vivienda.
- Vistas 3D, planta, desde la terraza y desde el salón.
- Cocina abierta o cerrada (solo en la de 3 dormitorios), con isla y taburetes.
- Plano original en el suelo o acabados, muebles, etiquetas y altura de muros ajustable.
- Desplazamiento con botón Mover, flechas o WASD.
- Panel **Diseños**: las 3 opciones de mueble (Blanco, Roble Nudos Natural, Roble Nudos Tabaco) y las 3 de encimera Silestone (Gris Expo, Motion Grey, Blanco Maple) de Cocinas Antalia, con la encimera subiendo hasta los muebles altos.
- Suelos de la promotora en Diseños: tarima Kaindl (Roble Evoke Coast, Córdoba Crema, Historic Artic), porcelánico de mejora Viggo (Roble, Arce) y suelo de cocina Rodano (Chalk, Dark Grey o igual que la casa).
- Vista **Dentro** (a la altura de los ojos, con techo) y **acabado realista** (iluminación de estudio, reflejos y sombras suaves).
- **Entorno del edificio** (P6 3ºA): volumetría aproximada del conjunto en U, con las otras alas, el patio, el pádel, la piscina y los edificios bajos, para ver las vistas reales desde la terraza.
- Decoración del P6 3ºA inspirada en las imágenes de diseño: cuadros (texturas en `img/deco/`), cortinas de lino, lámparas de ratán, taburetes y sillas tapizadas, guirnalda y farolillos en la terraza.
- **Hacer foto** de la vista actual y **fotos de las 9 combinaciones** de cocina. En `fotos/` están las de la cocina abierta del P6 3ºA.

## Estructura

- `index.html`: página y estilos.
- `js/muebles.js`: materiales y biblioteca de muebles.
- `js/viviendas.js`: muros, puertas, ventanas, armarios, estancias y muebles de cada vivienda.
- `js/app.js`: motor del visor.
- `img/`: planos 2D usados como textura del suelo.

Medidas orientativas, no vinculantes, igual que los planos comerciales de los que salen.
