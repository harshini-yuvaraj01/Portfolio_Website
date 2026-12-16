/*Navigation, filtering and interactive features*/

// ==========================================
// 1. MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

// Open and close the mobile navigation menu
menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// Close menu when a navigation link is clicked
navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// Close menu when Escape key is pressed
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    }

});


// ==========================================
// 2. PROJECT FILTERING
// ==========================================

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        // Get selected category
        const selectedFilter = button.getAttribute("data-filter");

        // Update active filter button
        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");


        // Show or hide projects
        projectCards.forEach((card) => {

            const projectCategory = card.getAttribute("data-category");

            if (
                selectedFilter === "all" ||
                selectedFilter === projectCategory
            ) {

                card.style.display = "";

            } else {

                card.style.display = "none";

            }

        });

    });

});


// ==========================================
// 3. ACTIVE NAVIGATION ON SCROLL
// ==========================================

const sections = document.querySelectorAll("main section[id]");

const observerOptions = {

    root: null,

    rootMargin: "-30% 0px -60% 0px",

    threshold: 0

};


const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            const currentSectionId = entry.target.getAttribute("id");

            navLinks.forEach((link) => {

                link.classList.remove("active");

                if (link.getAttribute("href") === `#${currentSectionId}`) {

                    link.classList.add("active");

                }

            });

        }

    });

}, observerOptions);


// Observe each section
sections.forEach((section) => {

    sectionObserver.observe(section);

});


// ==========================================
// 4. DYNAMIC COPYRIGHT YEAR
// ==========================================

const currentYear = document.getElementById("current-year");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


// ==========================================
// 5. CONSOLE MESSAGE
// ==========================================

console.log("Welcome to Harshini Y's Portfolio!");
console.log("Portfolio JavaScript loaded successfully.");