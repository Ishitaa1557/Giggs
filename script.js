
// ==========================================
// GIGGS - MAIN JAVASCRIPT
// ==========================================


// 1. HOMEPAGE CATEGORY FILTERS + SEARCH

const homeFilterButtons = document.querySelectorAll(".filter-btn");
const homeGigCards = document.querySelectorAll(".gig-card");
const homeSearch = document.getElementById("gigSearch");
const homeSearchButton = document.getElementById("searchButton");

function filterHomeGigs() {
    const activeButton = document.querySelector(".filter-btn.active");
    const category = activeButton ? activeButton.dataset.category : "all";
    const searchTerm = homeSearch ? homeSearch.value.toLowerCase().trim() : "";

    homeGigCards.forEach(card => {
        const matchesCategory =
            category === "all" || card.dataset.category === category;

        const matchesSearch =
            card.textContent.toLowerCase().includes(searchTerm);

        card.style.display =
            matchesCategory && matchesSearch ? "" : "none";
    });
}

homeFilterButtons.forEach(button => {
    button.addEventListener("click", () => {
        homeFilterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
        filterHomeGigs();
    });
});

if (homeSearch) {
    homeSearch.addEventListener("input", filterHomeGigs);
}

if (homeSearchButton) {
    homeSearchButton.addEventListener("click", filterHomeGigs);
}


// 2. EXPLORE PAGE CATEGORY FILTERS

const exploreCategories = document.querySelectorAll(".explore-category");
const exploreCards = document.querySelectorAll(".explore-gig-card");

const locationFilter = document.getElementById("locationFilter");
const modeFilter = document.getElementById("modeFilter");
const scheduleFilter = document.getElementById("scheduleFilter");
const payFilter = document.getElementById("payFilter");
const skillsFilter = document.getElementById("skillsFilter");
const durationFilter = document.getElementById("durationFilter");

const exploreSearch = document.getElementById("exploreSearch");
const exploreSearchBtn = document.getElementById("exploreSearchBtn");
const sortGigs = document.getElementById("sortGigs");
const resetFilters = document.getElementById("resetFilters");
const resultsCount = document.getElementById("resultsCount");
const noResults = document.getElementById("noResults");
const exploreGigGrid = document.getElementById("exploreGigGrid");

let activeExploreCategory = "all";

function filterExploreGigs() {
    if (!exploreGigGrid) return;

    const searchTerm = exploreSearch
        ? exploreSearch.value.toLowerCase().trim()
        : "";

    const location = locationFilter?.value || "";
    const mode = modeFilter?.value || "";
    const schedule = scheduleFilter?.value || "";
    const minimumPay = Number(payFilter?.value || 0);
    const skill = skillsFilter?.value || "";
    const duration = durationFilter?.value || "";

    let visibleCards = [];

    exploreCards.forEach(card => {
        const category = card.dataset.category;
        const cardLocation = card.dataset.location;
        const cardMode = card.dataset.mode;
        const cardSchedule = card.dataset.schedule;
        const cardPay = Number(card.dataset.pay || 0);
        const cardSkills = card.dataset.skills;
        const cardDuration = card.dataset.duration;

        const matchesCategory =
            activeExploreCategory === "all" ||
            category === activeExploreCategory ||
            (activeExploreCategory === "internships" &&
             card.dataset.type === "internship");

        
const matchesLocation =
    location === "all" || cardLocation === location;

const matchesMode =
    mode === "all" || cardMode === mode;

const matchesSchedule =
    schedule === "all" || cardSchedule === schedule;

const matchesSkills =
    skill === "all" || cardSkills === skill;

const matchesDuration =
    duration === "all" || cardDuration === duration;

const matchesPay = cardPay >= minimumPay;
        const matchesSearch =
            card.textContent.toLowerCase().includes(searchTerm);

        const shouldShow =
            matchesCategory &&
            matchesLocation &&
            matchesMode &&
            matchesSchedule &&
            matchesPay &&
            matchesSkills &&
            matchesDuration &&
            matchesSearch;

        card.style.display = shouldShow ? "" : "none";

        if (shouldShow) {
            visibleCards.push(card);
        }
    });

    if (resultsCount) {
        resultsCount.textContent =
            `Showing ${visibleCards.length} opportunities`;
    }

    if (noResults) {
        noResults.style.display =
            visibleCards.length === 0 ? "block" : "none";
    }
}


// 3. CATEGORY BUTTON EVENTS

exploreCategories.forEach(button => {
    button.addEventListener("click", () => {
        exploreCategories.forEach(category =>
            category.classList.remove("active")
        );

        button.classList.add("active");
        activeExploreCategory = button.dataset.category;

        filterExploreGigs();
    });
});


// 4. ADVANCED FILTER EVENTS

[
    locationFilter,
    modeFilter,
    scheduleFilter,
    payFilter,
    skillsFilter,
    durationFilter
].forEach(filter => {
    if (filter) {
        filter.addEventListener("change", filterExploreGigs);
    }
});


// 5. SEARCH EVENTS

if (exploreSearch) {
    exploreSearch.addEventListener("input", filterExploreGigs);
}

if (exploreSearchBtn) {
    exploreSearchBtn.addEventListener("click", filterExploreGigs);
}


// 6. SORT OPPORTUNITIES

if (sortGigs && exploreGigGrid) {
    sortGigs.addEventListener("change", () => {
        const cards = Array.from(exploreCards);

        if (sortGigs.value === "pay-high") {
            cards.sort((a, b) =>
                Number(b.dataset.pay) - Number(a.dataset.pay)
            );
        } else if (sortGigs.value === "pay-low") {
            cards.sort((a, b) =>
                Number(a.dataset.pay) - Number(b.dataset.pay)
            );
        }

        cards.forEach(card => exploreGigGrid.appendChild(card));

        filterExploreGigs();
    });
}


// 7. RESET FILTERS

if (resetFilters) {
    resetFilters.addEventListener("click", () => {
        [
            locationFilter,
            modeFilter,
            scheduleFilter,
            payFilter,
            skillsFilter,
            durationFilter
        ].forEach(filter => {
            if (filter) filter.selectedIndex = 0;
        });

        if (exploreSearch) exploreSearch.value = "";

        if (sortGigs) sortGigs.selectedIndex = 0;

        activeExploreCategory = "all";

        exploreCategories.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.category === "all"
            );
        });

        filterExploreGigs();
    });
}


// 8. SAVE OPPORTUNITIES

document.addEventListener("click", event => {
    const saveButton = event.target.closest(".save-gig, .explore-save");

    if (!saveButton) return;

    const saved = saveButton.classList.toggle("saved");

    saveButton.textContent = saved ? "♥" : "♡";
});


// 9. MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        menuToggle.textContent =
            navLinks.classList.contains("active") ? "✕" : "☰";
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.textContent = "☰";
        });
    });
}


// INITIALIZE EXPLORE PAGE

filterExploreGigs();

// ==========================================
// 10. APPLICATION MODAL FUNCTIONALITY
// ==========================================

const applicationModal = document.getElementById("applicationModal");
const closeApplication = document.getElementById("closeApplication");
const applicationGigTitle = document.getElementById("applicationGigTitle");
const applicationForm = document.getElementById("applicationForm");

// OPEN APPLICATION POPUP
document.querySelectorAll(".explore-apply").forEach(button => {

    button.addEventListener("click", () => {

        const gigCard = button.closest(".explore-gig-card");
        const gigTitle = gigCard.querySelector("h3").textContent;

        applicationGigTitle.textContent =
            "You are applying for: " + gigTitle;

        applicationModal.classList.add("active");

        document.body.style.overflow = "hidden";
    });

});

// CLOSE APPLICATION POPUP
function closeApplicationModal() {
    applicationModal.classList.remove("active");
    document.body.style.overflow = "";
}

if (closeApplication) {
    closeApplication.addEventListener("click", closeApplicationModal);
}

// CLOSE WHEN CLICKING OUTSIDE THE FORM
if (applicationModal) {
    applicationModal.addEventListener("click", event => {
        if (event.target === applicationModal) {
            closeApplicationModal();
        }
    });
}

// CLOSE USING ESCAPE KEY
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && applicationModal?.classList.contains("active")) {
        closeApplicationModal();
    }
});

// DEMO APPLICATION SUBMISSION
if (applicationForm) {
    applicationForm.addEventListener("submit", event => {
        event.preventDefault();

        alert("Application submitted successfully! This is a frontend demo.");

        applicationForm.reset();
        closeApplicationModal();
    });
}

const downloadResumeBtn = document.getElementById("downloadResume");

downloadResumeBtn.addEventListener("click", function() {
    const resumeContent = document.getElementById("resumePreview");

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
        alert("Please allow pop-ups to download your resume.");
        return;
    }

    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>My GIGGS Resume</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    padding: 40px;
                    color: #25243c;
                    line-height: 1.6;
                }

                h2 { font-size: 28px; }
                h3 {
                    color: #6545d8;
                    font-size: 13px;
                    margin-top: 25px;
                }
                h4 { color: #6545d8; }
                p { font-size: 13px; white-space: pre-wrap; }
                hr { border: 1px solid #6545d8; }

                @page {
                    size: A4;
                    margin: 18mm;
                }
            </style>
        </head>
        <body>
            ${resumeContent.innerHTML}
        </body>
        </html>
    `);

    printWindow.document.close();
    printWindow.focus();

    printWindow.onload = function() {
        printWindow.print();
    };
});
