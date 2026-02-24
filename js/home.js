// Click-based offer highlight
const offers = document.querySelectorAll(".offer");

offers.forEach(offer => {
    offer.addEventListener("click", () => {
        // Remove active class from all offers
        offers.forEach(o => o.classList.remove("active"));

        // Add active class to clicked offer
        offer.classList.add("active");
    });
});
