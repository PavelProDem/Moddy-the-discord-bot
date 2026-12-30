
(() => {
    const key = "moddy-theme";
    const root = document.documentElement;

    let saved;
    try {
        saved = localStorage.getItem(key);
    } catch (_) {}

    const initial = saved === "dark" || saved === "light"
        ? saved
        : (window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark" : "light");

    function applyTheme(theme) {
        root.dataset.theme = theme;

        const button = document.querySelector(".theme-toggle");
        if (button) {
            button.textContent = theme === "dark" ? "☀" : "☾";
            button.setAttribute(
                "aria-label",
                theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            );
        }

        document.querySelector('meta[name="theme-color"]')
            ?.setAttribute("content", theme === "dark" ? "#111318" : "#f3f4f6");
    }

    applyTheme(initial);

    document.addEventListener("DOMContentLoaded", () => {
        const button = document.querySelector(".theme-toggle");

        if (!button) return;

        button.addEventListener("click", () => {
            const next = root.dataset.theme === "dark" ? "light" : "dark";

            applyTheme(next);

            try {
                localStorage.setItem(key, next);
            } catch (_) {}
        });
    });
})();
