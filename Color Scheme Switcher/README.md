# Color Scheme Switcher
A responsive, glassmorphic color scheme switcher designed to transition webpage backgrounds smoothly using vanilla frontend web technologies.

## Features
- Perfect viewport vertical and horizontal layout centering.
- Glassmorphic card styling with backdrop filtering.
- GPU-accelerated background color transitions.
- Interactive circular color selectors with active indicator rings.
- Dynamic theme synchronization mapping selected colors to CSS root variables.
- Structured step-by-step user guide explaining the technical flow.

## Tech Stack
- **Languages**: HTML5, CSS3, JavaScript (ES6)
- **Tools/Libraries**: Google Fonts (Outfit)

## Project Structure
```
.
├── index.html       # Markup structure, vector icon, and step guide
├── style.css        # Layout design, variable definitions, glassmorphism, and animations
├── script.js        # DOM selectors, click listeners, event delegation, and theme updates
└── README.md        # Technical project documentation
```

## Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/color-scheme-switcher.git
   ```
2. Navigate into the project folder:
   ```bash
   cd color-scheme-switcher
   ```

## Usage
Double-click `index.html` to open the webpage in any web browser, or serve it using a lightweight local web server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server -p 8000
```

## Architecture
The application runs entirely client-side. JavaScript registers a single click listener on the parent container (Event Delegation pattern), reads a custom color hex from the clicked element's `data-color` attribute, and mutates the body background and CSS variables. The browser style engine applies transitions on the updated background properties to render a smooth fade.

## Future Improvements
- **Theme Persistence**: Save user choices in `window.localStorage` to load their preferred theme on reload.
- **Accessibility Controls**: Map keyboard keys (1–4) to select colors and include screen-reader announcements.
- **System Theme Syncing**: Automatically detect system dark/light preferences (`prefers-color-scheme`) and adjust initial palettes.

## License
MIT License

---

# What You Can Learn From This Project

### Event Delegation Pattern
Rather than attaching event listeners to each color selector individually, a single listener is bound to the parent wrapper (`#colorSwitcher`). This captures events as they bubble up, which reduces browser memory usage and prevents leaks:
* **Where implemented**: [script.js:L20-L29](file:///C:/Users/Amit/OneDrive%20-%20Suraj%20Gupta/Desktop/Javascript%20Practice/Color%20Scheme%20Switcher/script.js#L20-L29)

### CSS Custom Properties for Thematic Accents
By binding CSS variables (`--active-color`, `--bg-glow-color`) to the document root and updating them dynamically with JavaScript (`root.style.setProperty`), unrelated elements sync their theme accent styling without hardcoded script overrides:
* **Where implemented**: [style.css:L13-L14](file:///C:/Users/Amit/OneDrive%20-%20Suraj%20Gupta/Desktop/Javascript%20Practice/Color%20Scheme%20Switcher/style.css#L13-L14) and [script.js:L42-L43](file:///C:/Users/Amit/OneDrive%20-%20Suraj%20Gupta/Desktop/Javascript%20Practice/Color%20Scheme%20Switcher/script.js#L42-L43)

### Safe DOM Manipulation
The JavaScript controller retrieves parameters using `getAttribute` and modifies style values directly, avoiding methods like `innerHTML` that introduce DOM-based Cross-Site Scripting (XSS) security vectors.
* **Where implemented**: [script.js:L38-L43](file:///C:/Users/Amit/OneDrive%20-%20Suraj%20Gupta/Desktop/Javascript%20Practice/Color%20Scheme%20Switcher/script.js#L38-L43)

### Layout Easing and Transition Optimization
Configuring CSS transitions explicitly for `background-color` instead of using the generic `all` keyword prevents layout thrashing, ensuring smooth frame-rates on mobile GPUs.
* **Where implemented**: [style.css:L26-L28](file:///C:/Users/Amit/OneDrive%20-%20Suraj%20Gupta/Desktop/Javascript%20Practice/Color%20Scheme%20Switcher/style.css#L26-L28)

### Contrast-Resilient UI Styling
The card container uses a semi-transparent dark background (`rgba(15, 23, 42, 0.65)`) with a strong backdrop blur (`blur(24px)`). This creates a legible barrier between dark card text and light or highly saturated backgrounds.
* **Where implemented**: [style.css:L50-L64](file:///C:/Users/Amit/OneDrive%20-%20Suraj%20Gupta/Desktop/Javascript%20Practice/Color%20Scheme%20Switcher/style.css#L50-L64)
