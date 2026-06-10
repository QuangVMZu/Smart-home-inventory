# Smart Home Inventory App — Market Analysis Deck

A ready-to-run 12-slide web presentation built with plain HTML, CSS and vanilla JavaScript.

This version keeps the existing visual system from the provided ZIP and updates the deck content using the supplied Markdown files and interview-response sheet. The focus is now market analysis: market pain, user behavior, customer segments, competitor gap, product-market fit, business model and scalability.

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
├── exe.md
├── week2.md
├── ThiTruong.md
├── _Interview Form (Câu trả lời) - Câu trả lời biểu mẫu 1.csv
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

- Bottom-right Previous / Next controls
- Left / Right arrow keys
- `F` toggles fullscreen
- Escape exits fullscreen normally
- Language switcher: English / Vietnamese
- Theme switcher: Light / Dark / Warm Wood

## Content sources

- `exe.md`: full project context and validation notes
- `week2.md`: English startup problem, solution and quantified benefits
- `ThiTruong.md`: market size, growth, trends, target segments and competitors
- `_Interview Form (Câu trả lời) - Câu trả lời biểu mẫu 1.csv`: interview-form responses used for user-behavior and validation slides

## Notes

- Content is stored in a structured translation object inside `js/main.js`.
- Theme, language and selected slide are saved to `localStorage`.
- The design system and presentation shell are preserved from the provided ZIP.
