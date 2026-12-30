const hostels = {
    1: { name: "Blue Gate Hostel", info: "Tesano, GH₵4,500 per year" },
    2: { name: "Palm view Hostel", info: "Tesano, GH₵3,800 per year" },
    3: { name: "Universal Hostel", info: "Abeka, GH₵5,200 per year" }
};

const id = new URLSearchParams(location.search).get("id");
const hostel = hostels[id];

document.querySelector("#name").textContent = hostel ? hostel.name : "Hostel not found";
document.querySelector("#info").textContent = hostel ? hostel.info : "";


const form = document.querySelector("#booking");

form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page reloading
    document.querySelector("#message").textContent =
        "Form checked. Saving comes next.";
    form.reset();
});











