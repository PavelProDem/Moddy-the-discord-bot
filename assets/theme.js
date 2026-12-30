(() => {
    const root = document.documentElement;
    const button = document.querySelector(".theme-toggle");
    const icon = button?.querySelector(".theme-icon");
    const themeColor = document.querySelector('meta[name="theme-color"]');
    let theme;

    try {
        theme = localStorage.getItem("moddy-theme");
    } catch {
        // Continue with the system preference when storage is unavailable.
    }

    if (theme !== "light" && theme !== "dark") {
        theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }

    function applyTheme(nextTheme) {
        root.dataset.theme = nextTheme;
        if (icon) icon.textContent = nextTheme === "dark" ? "☀" : "☾";

        const label = nextTheme === "dark" ? "Switch to light theme" : "Switch to dark theme";
        button?.setAttribute("aria-label", label);
        button?.setAttribute("title", label);
        themeColor?.setAttribute("content", nextTheme === "dark" ? "#111318" : "#ffffff");
    }

    applyTheme(theme);

    button?.addEventListener("click", () => {
        theme = root.dataset.theme === "dark" ? "light" : "dark";
        applyTheme(theme);
        try {
            localStorage.setItem("moddy-theme", theme);
        } catch {
            // The chosen theme still applies until the page is closed.
        }
    });
})();
