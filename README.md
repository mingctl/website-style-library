# Vibecoding Style Library

Ten full-page website demos in distinctive, easy-to-recognise styles. Open any page, then tap **How it's built** (bottom right) for the page structure, colors, fonts, key code, build steps and a copy-ready prompt you can give to an AI.

| Page | Style |
| --- | --- |
| `fernhollow.html` | Night flower valley: 3D three.js hero with custom shaders, cursor push and hover dispersal |
| `aurora.html` | Aurora hero: drifting blurred gradients, grain, frosted glass |
| `spotlight.html` | Cursor spotlight reveal on a near-black site |
| `vinyl.html` | Vinyl turntable music app with generated audio |
| `folders.html` | Portfolio as stacked sticky folders |
| `swiss.html` | Swiss grid portfolio (press `G` to show the grid) |
| `polaroid.html` | Draggable, flippable Polaroid travel album |
| `crt.html` | CRT phosphor terminal portfolio |
| `rpg.html` | Pixel RPG village homepage |
| `neobrutal.html` | Neo-brutalism sticker portfolio |

## Run it

No build step. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000. Pages load Google Fonts, so they need a network connection for the intended typefaces.

## How the "How it's built" drawer works

Each page defines `window.HOWTO = {...}` and loads `howto.js`, which renders the drawer in a shadow root so it never clashes with the page's own CSS.
