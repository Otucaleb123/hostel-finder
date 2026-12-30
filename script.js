const search = document.querySelector("#search");
const cards = document.querySelectorAll(".card");

search.addEventListener("input", function () {
    const typed = search.value.toLowerCase();

    cards.forEach(function (card) {
        const name = card.querySelector("h2").textContent.toLowerCase();
        card.hidden = !name.includes(typed);
    });
});