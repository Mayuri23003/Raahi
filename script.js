/* ===================== Raahi — Tour Packages ===================== */

// Tour package data
const tourPackages = [
    {
        id: "goa-beach",
        name: "Goa Beach Escape",
        category: "Family",
        duration: "5 Days / 4 Nights",
        price: 14999,
        popular: true,
        image: "https://images.pexels.com/photos/37940208/pexels-photo-37940208.jpeg?auto=compress&cs=tinysrgb&w=800",
        description: "Relax on the golden beaches of Goa with water sports, seafood and sunset cruises. Perfect for families and beach lovers."
    },
    {
        id: "himachal-trek",
        name: "Himachal Adventure Trek",
        category: "Adventure",
        duration: "7 Days / 6 Nights",
        price: 21999,
        popular: true,
        image: "https://images.pexels.com/photos/30671752/pexels-photo-30671752.jpeg?auto=compress&cs=tinysrgb&w=800",
        description: "Trek through the majestic Himalayas, camp under starry skies and explore hidden mountain valleys."
    },
    {
        id: "kerala-backwater",
        name: "Kerala Backwater Cruise",
        category: "Premium",
        duration: "4 Days / 3 Nights",
        price: 18499,
        popular: false,
        image: "https://images.pexels.com/photos/34588372/pexels-photo-34588372.jpeg?auto=compress&cs=tinysrgb&w=800",
        description: "Drift through palm-fringed backwaters on a luxury houseboat, enjoy Ayurvedic spa and fresh Kerala cuisine."
    },
    {
        id: "golden-triangle",
        name: "Golden Triangle Budget Tour",
        category: "Budget",
        duration: "6 Days / 5 Nights",
        price: 8999,
        popular: false,
        image: "https://images.pexels.com/photos/38263403/pexels-photo-38263403.jpeg?auto=compress&cs=tinysrgb&w=800",
        description: "Explore Delhi, Agra and Jaipur — home of the Taj Mahal — at an unbeatable budget-friendly price."
    },
    {
        id: "rajasthan-royal",
        name: "Royal Rajasthan Explorer",
        category: "Premium",
        duration: "8 Days / 7 Nights",
        price: 32999,
        popular: true,
        image: "https://images.pexels.com/photos/30171014/pexels-photo-30171014.jpeg?auto=compress&cs=tinysrgb&w=800",
        description: "Experience royal palaces, desert safaris and vibrant bazaars across Jaipur, Jodhpur and Udaipur."
    },
    {
        id: "manali-family",
        name: "Manali Family Vacation",
        category: "Family",
        duration: "5 Days / 4 Nights",
        price: 13499,
        popular: false,
        image: "https://images.pexels.com/photos/31029368/pexels-photo-31029368.jpeg?auto=compress&cs=tinysrgb&w=800",
        description: "A family-friendly hill station getaway with snow activities, paragliding and cozy stays in Manali."
    }
];

// DOM elements
const packageGrid = document.getElementById("packageGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const noResults = document.getElementById("noResults");
const bookingModalEl = document.getElementById("bookingModal");
const bookingForm = document.getElementById("bookingForm");
const bookingAlert = document.getElementById("bookingAlert");
const bookingAlertMessage = document.getElementById("bookingAlertMessage");

let selectedPackage = null;
const bookingModal = bookingModalEl ? new bootstrap.Modal(bookingModalEl) : null;

// Render a single package card
function createPackageCard(pkg) {
    const col = document.createElement("div");
    col.className = "col-md-6 col-lg-4 package-card";
    col.dataset.name = pkg.name.toLowerCase();
    col.dataset.category = pkg.category;

    col.innerHTML = `
        <div class="card h-100 shadow-sm">
            <div class="position-relative">
                <img src="${pkg.image}" class="card-img-top" alt="${pkg.name}">
                ${pkg.popular ? '<span class="badge bg-danger position-absolute top-0 end-0 m-2">Popular</span>' : ""}
            </div>
            <div class="card-body d-flex flex-column">
                <span class="badge bg-secondary align-self-start mb-2">${pkg.category}</span>
                <h5 class="card-title">${pkg.name}</h5>
                <p class="card-text small text-muted">
                    <i class="bi bi-clock me-1"></i>${pkg.duration}
                </p>
                <p class="package-price">₹${pkg.price.toLocaleString("en-IN")}</p>
                <button type="button" class="btn btn-chalochale text-white mt-auto book-now-btn"
                        data-package-id="${pkg.id}">Book Now</button>
            </div>
        </div>
    `;
    return col;
}

// Render all package cards
function renderPackages() {
    packageGrid.innerHTML = "";
    tourPackages.forEach((pkg) => packageGrid.appendChild(createPackageCard(pkg)));
}

// Filter packages based on search text and category
function applyFilters() {
    const query = searchInput.value.trim().toLowerCase();
    const category = categoryFilter.value;
    const cards = packageGrid.querySelectorAll(".package-card");
    let visibleCount = 0;

    cards.forEach((card) => {
        const matchesSearch = card.dataset.name.includes(query);
        const matchesCategory = category === "All" || card.dataset.category === category;
        const show = matchesSearch && matchesCategory;
        card.classList.toggle("d-none", !show);
        if (show) visibleCount++;
    });

    noResults.classList.toggle("d-none", visibleCount > 0);
}

// Populate modal with selected package details
function openBookingModal(pkg) {
    selectedPackage = pkg;
    document.getElementById("modalPackageName").textContent = pkg.name;
    document.getElementById("modalPackagePrice").textContent =
        "₹" + pkg.price.toLocaleString("en-IN");
    document.getElementById("modalPackageDuration").textContent = pkg.duration;
    document.getElementById("modalPackageDescription").textContent = pkg.description;
    bookingModal?.show();
}

// Handle booking form submission
function handleBookingSubmit(event) {
    event.preventDefault();

    if (!bookingForm.checkValidity()) {
        bookingForm.classList.add("was-validated");
        return;
    }

    const name = document.getElementById("travelerName").value.trim();
    const travelers = document.getElementById("travelerCount").value;

    // Show confirmation alert
    bookingAlertMessage.textContent =
        `Thank you, ${name}! Your booking for "${selectedPackage.name}" ` +
        `(${travelers} traveler${travelers > 1 ? "s" : ""}) has been received. ` +
        `Our team will contact you shortly.`;
    bookingAlert.classList.remove("d-none");
    bookingAlert.scrollIntoView({ behavior: "smooth", block: "center" });

    // Reset form and close modal
    bookingForm.reset();
    bookingForm.classList.remove("was-validated");
    bookingModal?.hide();
}

// Handle contact form submission
function handleContactSubmit(event) {
    event.preventDefault();
    const form = event.target;

    if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
    }

    const alertBox = document.getElementById("contactAlert");
    if (alertBox) {
        alertBox.classList.remove("d-none");
        alertBox.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    form.reset();
    form.classList.remove("was-validated");
}

// Event listeners
document.addEventListener("DOMContentLoaded", () => {
    // Tour packages (only present on packages.html)
    if (packageGrid && searchInput && categoryFilter && noResults) {
        renderPackages();

        // Search and filter
        searchInput.addEventListener("input", applyFilters);
        categoryFilter.addEventListener("change", applyFilters);

        // Book Now buttons (delegated)
        packageGrid.addEventListener("click", (event) => {
            const btn = event.target.closest(".book-now-btn");
            if (!btn) return;
            const pkg = tourPackages.find((p) => p.id === btn.dataset.packageId);
            if (pkg) openBookingModal(pkg);
        });

        // Booking form submit
        bookingForm?.addEventListener("submit", handleBookingSubmit);
    }

    // Contact form (only present on contact.html)
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", handleContactSubmit);
    }

    // Subtle fade-in animation for sections as they scroll into view
    const revealElements = document.querySelectorAll("section, .character-img");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach((el) => {
        el.classList.add("reveal");
        observer.observe(el);
    });
});
