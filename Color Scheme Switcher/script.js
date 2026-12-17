/**
 * Color Scheme Switcher Logic
 * 
 * This script manages the selection of background color states by:
 * 1. Listening for user interactions (clicks) on the circular buttons.
 * 2. Retrieving the designated hex color from the button's data-color attribute.
 * 3. Updating the webpage's background and matching UI theme variables dynamically.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Select important elements from the DOM
  const body = document.body;
  const colorSwitcher = document.getElementById('colorSwitcher');
  const colorBtns = document.querySelectorAll('.color-btn');
  const root = document.documentElement;

  // Initialize the app state with the default active button's color
  const initialActiveBtn = document.querySelector('.color-btn.active');
  if (initialActiveBtn) {
    const defaultColor = initialActiveBtn.getAttribute('data-color');
    applyColorTheme(defaultColor, initialActiveBtn);
  }

  /**
   * Event Listener using Event Delegation
   * Instead of binding listeners to all 4 buttons individually, we bind a single listener 
   * to the parent container '.color-switcher' to capture click events bubble-up.
   */
  colorSwitcher.addEventListener('click', (event) => {
    // Find if the clicked target (or its ancestor) matches the '.color-btn' selector
    const clickedBtn = event.target.closest('.color-btn');
    if (!clickedBtn) return; // Ignore clicks outside the buttons

    // Extract the target hex color code from the HTML 'data-color' attribute
    const selectedColor = clickedBtn.getAttribute('data-color');

    // Trigger the theme transformation
    applyColorTheme(selectedColor, clickedBtn);
  });

  /**
   * Updates the webpage style state to match the chosen color.
   * @param {string} colorHex - The hex code representation of the color (e.g. "#ff6b6b").
   * @param {HTMLElement} activeBtn - The HTML button that was clicked.
   */
  function applyColorTheme(colorHex, activeBtn) {
    // 1. Change the actual body background style. 
    // CSS handles the transition time and curve using the 'transition' property on the body.
    body.style.backgroundColor = colorHex;

    // 2. Dynamically assign CSS variable tokens.
    // This synchronizes thematic accent colors like icon backgrounds, border effects, and code markup.
    root.style.setProperty('--active-color', colorHex);
    root.style.setProperty('--bg-glow-color', colorHex);

    // 3. Clear 'active' class styling from all color selector buttons.
    colorBtns.forEach(btn => btn.classList.remove('active'));

    // 4. Set the clicked button as the new active element to display the outer selection ring.
    activeBtn.classList.add('active');
  }
});
