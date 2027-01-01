const db = window.supabase.createClient(
    "https://lwujycjtkngqfkkwwfng.supabase.co",
    "sb_publishable_iJx0UQhA4RgI6PHUGcr4Bg_BMrheI23"
);

const search = document.querySelector("#search");

function filterCards() {
    const typed = search.value.toLowerCase();
    document.querySelectorAll(".card").forEach(function (card) {
        const name = card.querySelector("h2").textContent.toLowerCase();
        card.hidden = !name.includes(typed);
    });
}
search.addEventListener("input", filterCards);

async function loadApproved() {
    const { data, error } = await db.from("listings")
        .select("name, area, price")
        .eq("approved", true);
    if (error) return console.log(error);

    data.forEach(function (hostel) {
        const card = document.createElement("article");
        card.className = "card";
        const name = document.createElement("h2");
        name.textContent = hostel.name;
        const info = document.createElement("p");
        info.textContent = `${hostel.area}, GH₵${hostel.price.toLocaleString()} per year`;
        card.append(name, info);
        document.querySelector(".cards").append(card);
    });
    filterCards();
}
loadApproved();