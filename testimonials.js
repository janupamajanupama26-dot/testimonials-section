
const cards = Array.from(document.querySelectorAll(".testimonial-card"));
const filterButtons = document.querySelectorAll(".filter-btn");

const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");
const progressBar = document.querySelector("#progressBar");
const reviewCount = document.querySelector(".review-count");

let currentPage = 0;
const cardsPerPage = 3;
let filteredCards = [...cards];

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.filter;

        if (category === "all") {
            filteredCards = [...cards];
        } else {
            filteredCards = cards.filter(function(card) {
                return card.dataset.category === category;
            });
        }

        currentPage = 0;
        showTestimonials();
    });
});

function showTestimonials() {
    const totalPages = Math.max(
        1,
        Math.ceil(filteredCards.length / cardsPerPage)
    );

    if (currentPage >= totalPages) {
        currentPage = totalPages - 1;
    }

    cards.forEach(function(card) {
        card.style.display = "none";
    });

    const start = currentPage * cardsPerPage;
    const end = start + cardsPerPage;

    filteredCards.slice(start, end).forEach(function(card) {
        card.style.display = "flex";
    });

    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = currentPage === totalPages - 1;

    progressBar.style.width =
        ((currentPage + 1) / totalPages) * 100 + "%";

    const visibleStart = filteredCards.length === 0 ? 0 : start + 1;
    const visibleEnd = Math.min(end, filteredCards.length);

    reviewCount.textContent =
        String(visibleStart).padStart(2, "0") +
        " — " +
        String(visibleEnd).padStart(2, "0");
}

prevBtn.addEventListener("click", function() {
    if (currentPage > 0) {
        currentPage--;
        showTestimonials();
    }
});

nextBtn.addEventListener("click", function() {
    const totalPages = Math.ceil(filteredCards.length / cardsPerPage);

    if (currentPage < totalPages - 1) {
        currentPage++;
        showTestimonials();
    }
});

showTestimonials();
