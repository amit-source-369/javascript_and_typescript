# AeroBMI
A premium, responsive client-side Body Mass Index (BMI) and health calculator featuring dynamic metric/imperial unit switching, visual gauge visualization, and persistence-enabled light/dark themes.

## Features
- **Dual-Unit Converter**: Supports both Metric (kg/cm) and Imperial (lbs/ft-in) systems with clean unit switching and input clearing.
- **Visual Status Gauge**: An interactive gauge that maps the computed BMI score to corresponding health ranges (Underweight, Normal, Overweight, Obese) using CSS positioning.
- **Theme Engine**: Seamless light and dark mode toggles utilizing CSS variables and persisted via local storage.
- **Information Hub**: Custom tabbed guide detailing WHO BMI classifications, measurement instructions, and body composition limitations.
- **Dynamic Score Animation**: A JavaScript-driven count-up animation that visually interpolates the score upon calculations.
- **Advanced Health Metrics**: Computes and displays both the ideal weight range and the Ponderal Index.

## Tech Stack
- **Languages**: HTML5, CSS3, JavaScript (ES6+)
- **Tools/Libraries**: Lucide Icons, Google Fonts (Outfit)

## Project Architecture
The project is built as an event-driven, single-page application (SPA) with a clear separation of structure, style, and logic:
- **View Layer**: Managed via [index.html](index.html) using semantic HTML5 elements. Visual blocks are responsive and styled with modern CSS cards.
- **Design Tokens**: Defined in [style.css](style.css) using CSS variables, allowing real-time theme swapping by modifying the active root class (`.dark-theme` / `.light-theme`).
- **Controller/Logic Layer**: Configured in [script.js](script.js). It handles theme updates, unit transitions, form validation, math calculations, and UI updates.
- **Data Flow**:
  1. **Input**: User selects unit type and enters height and weight coordinates.
  2. **Validation**: JavaScript checks inputs against safe boundaries (e.g., 50–250 cm). Invalid values trigger CSS shake animations.
  3. **Calculation**: Standard formulas convert imperial values (if selected) to metric to determine:
     - $BMI = weight (kg) / height^2 (m)$
     - $Ponderal Index = weight (kg) / height^3 (m)$
  4. **Output Rendering**: Displays weight class badges, calculates ideal ranges ($18.5 \times height^2$ to $24.9 \times height^2$), animates the score value, and repositions the gauge pointer:
     - $pointerPercentage = \max\left(0, \min\left(100, \frac{BMI - 15}{40 - 15} \times 100\right)\right)$

## Installation
No installation or compiler is required. 
1. Clone or download this repository.
2. Open [index.html](index.html) directly in any modern web browser.

## Project Structure
```
.
├── index.html   # Application DOM skeleton, form templates, data tables, and tabs
├── script.js    # Logic controller: validation, units, themes, calculations, and animations
└── style.css    # Style rules: design tokens, dark/light definitions, and animations
```

- **[index.html](index.html)**: Builds the structure for the forms, SVG gradients, placeholder states, result metrics, WHO categories table, and footer disclaimer.
- **[script.js](script.js)**: Runs DOM manipulation, checks form constraints, performs BMI/Ponderal math, executes the linear numeric count-up animation, and updates local storage.
- **[style.css](style.css)**: Implements glassmorphism card layouts, CSS grid grids, blur blobs, active class transitions, custom tables, and input error highlights.

## Usage
- **Run Locally**: Open [index.html](index.html) in your browser.
- **Switch Theme**: Click the theme circle button in the header (persists to browser cache).
- **Calculate**: Choose either **Metric** or **Imperial**, enter metrics, and press **Calculate BMI**.

## API / Modules
The codebase is structured into self-contained operational blocks inside `script.js`:
- **Theme Toggle**: Governs dark/light state, sets document body flags, and stores keys in `localStorage`.
- **Unit Switcher**: Coordinates layout visibility between Metric/Imperial CSS input wrappers and handles input cleanup.
- **Tab Manager**: Coordinates display attributes of guide panels dynamically.
- **Validation Engine**: Performs bounds checks on numeric inputs before executing math formulas.
- **Result Presenter**: Updates text fields, changes class colors, maps values to percentages, and animates numbers.

## Future Improvements
- **BMR & TDEE Calculator**: Add features to calculate Basal Metabolic Rate and Total Daily Energy Expenditure.
- **Historical Tracking**: Enable saving past measurements using local storage to view progress lists or charts.
- **Custom Categorization Options**: Integrate modified ranges based on demographics or age groups (e.g., South Asian classifications).

---

# What You Can Learn From This Project
- **Theme Engineering via CSS Custom Properties**: How to create light and dark theme templates by toggling body class names and binding colors to layout parameters.
- **State-driven Input Handling**: How to clean up active forms and dynamically swap inputs (`.inputs-group.active`) to maintain UI state parity.
- **Time-based CSS & JS Animations**: Creating error shake feedback on input fields via keyframes, and designing custom count-up text interpolation using interval functions.
- **Relative Position Mapping**: Converting linear health data values (such as BMI scores between 15 and 40) into relative percentage units (0%–100%) to update style attributes on the fly.
- **State Persistence**: Syncing UI theme settings and settings preferences using browser `localStorage` endpoints.
