(() => {
    const storageKey = "moddy-theme";
    const root = document.documentElement;
    const button = document.querySelector(".theme-toggle");
    const icon = button?.querySelector(".theme-icon");
    const themeColor = document.querySelector('meta[name="theme-color"]');

    let savedTheme = null;
    try {
        savedTheme = localStorage.getItem(storageKey);
    } catch (_) {
        // Storage may be unavailable in restricted browsing contexts.
    }

    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialTheme =
        savedTheme === "dark" || savedTheme === "light"
            ? savedTheme
            : systemPrefersDark
                ? "dark"
                : "light";

    function applyTheme(theme) {
        root.dataset.theme = theme;

        if (icon) {
            icon.textContent = theme === "dark" ? "☀" : "☾";
        }

        if (button) {
            const label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
            button.setAttribute("aria-label", label);
            button.setAttribute("title", label);
        }

        themeColor?.setAttribute(
            "content",
            theme === "dark" ? "#111318" : "#f3f4f6"
        );
    }

    applyTheme(initialTheme);

    button?.addEventListener("click", () => {
        const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
        applyTheme(nextTheme);

        try {
            localStorage.setItem(storageKey, nextTheme);
        } catch (_) {
            // The selected theme still applies for the current page view.
        }
    });
})();
