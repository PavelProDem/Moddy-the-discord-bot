(() => {
    const input = document.getElementById("command-search");
    const count = document.getElementById("command-count");
    const empty = document.getElementById("no-results");
    const sections = [...document.querySelectorAll("[data-category]")];
    const cards = [...document.querySelectorAll(".command-card")];

    function filterCommands() {
        const query = input.value.trim().toLowerCase();
        let visible = 0;

        for (const card of cards) {
            const matches = !query || card.dataset.search.includes(query);
            card.hidden = !matches;
            if (matches) visible++;
        }
        for (const section of sections) {
            section.hidden = !section.querySelector(".command-card:not([hidden])");
        }
        count.textContent = `Showing ${visible} of ${cards.length} commands`;
        empty.hidden = visible !== 0;
    }

    input?.addEventListener("input", filterCommands);
})();
