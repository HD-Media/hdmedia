// Shared timeline, clock, cursor, and reveal behavior is initialized in main.js.
// Refresh scroll positions after the About page has loaded.
window.addEventListener('load', () => {
    if (window.ScrollTrigger) {
        window.ScrollTrigger.refresh();
    }
});