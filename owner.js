const db = window.supabase.createClient("https://lwujycjtkngqfkkwwfng.supabase.co", "sb_publishable_iJx0UQhA4RgI6PHUGcr4Bg_BMrheI23");
const form = document.querySelector("#listing");

form.addEventListener("submit", async function (event) {
    event.preventDefault();
    const listing = Object.fromEntries(new FormData(form));
    const { error } = await db.from("listings").insert(listing);
    document.querySelector("#message").textContent =
        error ? "Not sent. Please try again." : "Sent for review!";
    if (!error) form.reset();
});