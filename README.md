# Living dex de Boundless Black 2

App web para completar la living dex de Pokémon Boundless Black 2. Cargas tu archivo de guardado y ves el equipo, las 40 cajas, la Pokédex, los repetidos y cómo conseguir cada Pokémon que te falta. Tiene buscador por nombre o número y diez temas de color.

La partida se lee en tu propio navegador: no se modifica ni se envía a ningún sitio.

## Publicarla en GitHub Pages

1. Sube todos los archivos a la raíz de un repositorio público.
2. Entra en Settings, Pages. En Branch elige `main` y la carpeta `/ (root)`, y guarda.
3. En un par de minutos estará en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/`.

## Archivos

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | La app entera: diseño, código, tipografías y datos |
| `manifest.webmanifest`, `icono-192.png`, `icono-512.png` | Permiten instalarla como app |
| `sw.js` | Permite usarla sin conexión |

## Partidas compatibles

Archivos de guardado de 1 MB en formato `.sav`, `.dsv` o `.srm`. No sirven los guardados rápidos del emulador ni las partidas de Pokémon Negro 2 normal. Los encuentros corresponden a la versión 1.1.0 del hack.

## Créditos

- Boundless Black 2 y su documentación: [magickappy](https://github.com/magickappy/boundless-black-2).
- Formato de guardado y tablas: [bb2-save-editor](https://github.com/sofianeelhor/bb2-save-editor) (GPL-3.0), [BB2-Standalone-Save-Editor](https://github.com/Landeel/BB2-Standalone-Save-Editor) y [Boundless-Black-2-PKHeX](https://github.com/Volcano08/Boundless-Black-2-PKHeX).
- Nombres en español: PKHeX (GPL-3.0).
- Dibujos, gritos, descripciones, alturas y pesos: [PokéAPI](https://pokeapi.co).
- Tipografías Barlow y Barlow Condensed, de Jeremy Tribby, y Chakra Petch, de Cadson Demak, con licencia SIL Open Font 1.1.

Proyecto de fans, sin relación con Nintendo, Game Freak ni The Pokémon Company. Código con licencia GPL-3.0 (archivo `LICENSE`).
