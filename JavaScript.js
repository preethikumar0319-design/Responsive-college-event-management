
// Get HTML Elements

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const filterButtons = document.querySelectorAll(".filter-btn");
const eventCards = document.querySelectorAll(".event-card");

const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");

const modal = document.getElementById("registerModal");
const selectedEvent = document.getElementById("selectedEvent");

const registrationForm =
    document.getElementById("registrationForm");

const formMessage = document.getElementById("formMessage");

let activeCategory = "All";


// Display Current Year

document.getElementById("year").textContent =
    new Date().getFullYear();


// Mobile Navigation

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

    });

});


// Search and Filter Events

function filterEvents() {

    const searchTerm =
        searchInput.value.trim().toLowerCase();

    let visibleCount = 0;

    eventCards.forEach(card => {

        const categoryMatches =
            activeCategory === "All" ||
            card.dataset.category === activeCategory;

        const searchMatches =
            card.dataset.search.includes(searchTerm) ||
            card.querySelector("h3")
                .textContent.toLowerCase()
                .includes(searchTerm);

        const show =
            categoryMatches && searchMatches;

        card.hidden = !show;

        if (show) {
            visibleCount++;
        }

    });

    emptyState.hidden = visibleCount !== 0;

}


// Category Filter Buttons

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        activeCategory = button.dataset.filter;

        filterButtons.forEach(item => {

            item.classList.toggle(
                "active",
                item === button
            );

        });

        filterEvents();

    });

});


// Search Input

searchInput.addEventListener(
    "input",
    filterEvents
);


// Open Registration Popup

function openModal(eventName) {

    selectedEvent.textContent = eventName;

    formMessage.textContent = "";

    registrationForm.reset();

    modal.classList.add("open");

    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

}


// Close Registration Popup

function closeModal() {

    modal.classList.remove("open");

    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}


// Register Buttons

document.querySelectorAll(".register-btn").forEach(button => {

    button.addEventListener("click", () => {

        openModal(button.dataset.event);

    });

});


// Close Button

document.getElementById("modalClose")
    .addEventListener("click", closeModal);


// Close When Clicking Outside

modal.addEventListener("click", event => {

    if (event.target.dataset.close === "true") {

        closeModal();

    }

});


// Close Using Escape Key

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        modal.classList.contains("open")
    ) {

        closeModal();

    }

});


// Registration Form Submission

registrationForm.addEventListener("submit", event => {

    event.preventDefault();

    const formData = new FormData(registrationForm);

    const studentName =
        formData.get("name").trim();

    formMessage.textContent =
        `Thank you, ${studentName}! Your registration for ${selectedEvent.textContent} is complete.`;

    registrationForm.reset();

});
