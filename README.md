# Smart Home Inventory App — HTML Presentation

A ready-to-run 12-slide web presentation built with plain HTML, CSS and vanilla JavaScript. This version uses a larger slide canvas and compact bottom-right navigation so the slide content has more space.

## Folder structure

```text
smart-home-inventory-presentation/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/
│   ├── images/
│   │   ├── built_in_pantry.jpg
│   │   └── stocked_pantry.jpg
│   └── icons/
└── README.md
```

## How to run

Open `index.html` directly in a browser, or run a small local server:

```bash
python -m http.server 8080
```

Then visit:

```text
http://localhost:8080
```

## Controls

- Compact bottom-right Previous / Next controls
- Left / Right arrow keys
- `F` toggles fullscreen
- Escape exits fullscreen normally
- Language switcher: English / Vietnamese
- Theme switcher: Light / Dark / Warm Wood

## Notes

- Content is stored in a structured translation object inside `js/main.js`.
- Theme and language are saved to `localStorage`.
- The selected slide is also saved to `localStorage`.
- Visual assets are placed in `assets/images/`.

## Image sources

- `built_in_pantry.jpg`: Wikimedia Commons — Built-in pantry
- `stocked_pantry.jpg`: Wikimedia Commons — Stocked Pantry
