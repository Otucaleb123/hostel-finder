const hostels = {
    1: { name: "Blue Gate Hostel", info: "Tesano, GH₵4,500 per year" },
    2: { name: "Palm view Hostel", info: "Tesano, GH₵3,800 per year" },
    3: { name: "Universal Hostel", info: "Abeka, GH₵5,200 per year" }
};

const id = new URLSearchParams(location.search).get("id");
const hostel = hostels[id];

document.querySelector("#name").textContent = hostel ? hostel.name : "Hostel not found";
document.querySelector("#info").textContent = hostel ? hostel.info : "";



const db = window.supabase.createClient(
    "https://lwujycjtkngqfkkwwfng.supabase.co",
    "sb_publishable_iJx0UQhA4RgI6PHUGcr4Bg_BMrheI23"
);

const form = document.querySelector("#booking");
const message = document.querySelector("#message");
form.hidden = !hostel; // no form if the hostel doesn't exist

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const { error } = await db.from("bookings").insert({
        hostel_id: Number(id),
        student_name: document.querySelector("#student").value.trim(),
        phone: document.querySelector("#phone").value,
        move_in: document.querySelector("#date").value
    });

    if (error) {
        console.log(error);
        message.textContent = "Not sent. Please try again.";
    } else {
        message.textContent = "Request sent!";
        form.reset();
    }
});



const photoCount = 3; // Number of photos available for each hostel

for(let i = 1; i <= photoCount; i++) {
    const img = document.createElement("img");
    img.src = `images/hostel${id}-${i}.jpg`;
    img.alt = `${hostel.name} photo ${i}`;
    document.querySelector("#gallery").append(img);
}










