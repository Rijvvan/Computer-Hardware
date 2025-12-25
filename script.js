// ========== NAVBAR TOGGLE ==========
const navToggle = document.getElementById("navToggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
        navLinks.classList.toggle("show");
    });

    document.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("show");
        });
    });
}

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");
        if (targetId.length > 1) {
            e.preventDefault();
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                window.scrollTo({
                    top: targetEl.offsetTop - 60,
                    behavior: "smooth",
                });
            }
        }
    });
});

// ========== PRODUCT FILTERING ==========
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const productCards = document.querySelectorAll(".product-card");

function filterProducts() {
    const searchText = searchInput ? searchInput.value.toLowerCase().trim() : "";
    const selectedCategory = categoryFilter ? categoryFilter.value : "all";

    productCards.forEach((card) => {
        const title = card
            .querySelector(".product-title")
            .textContent.toLowerCase();
        const specs = card
            .querySelector(".product-specs")
            .textContent.toLowerCase();
        const category = card.dataset.category; // laptop, hardware, game, software

        const matchesSearch =
            title.includes(searchText) || specs.includes(searchText);
        const matchesCategory =
            selectedCategory === "all" || selectedCategory === category;

        if (matchesSearch && matchesCategory) {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    });
}

if (searchInput) searchInput.addEventListener("input", filterProducts);
if (categoryFilter) categoryFilter.addEventListener("change", filterProducts);

// ========== ADD TO CART (DEMO) ==========
document.querySelectorAll(".add-to-cart").forEach((btn) => {
    btn.addEventListener("click", () => {
        const productTitle = btn
            .closest(".product-card")
            .querySelector(".product-title").textContent;

        alert(`"${productTitle}" added to cart (demo only).`);
    });
});

// ========== CONTACT FORM ==========
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            alert("Please fill all required fields (Name, Email, Message).");
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            alert("Please enter a valid email address.");
            return;
        }

        alert("Thank you! Your message has been sent.");
        contactForm.reset();
    });
}

// ========== BUILD PC FORM ==========
const buildPcForm = document.getElementById("buildPcForm");

if (buildPcForm) {
    buildPcForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("buildName").value.trim();
        const budget = document.getElementById("buildBudget").value.trim();
        const use = document.getElementById("buildUse").value;
        const notes = document.getElementById("buildNotes").value.trim();

        if (!name || !budget || !use) {
            alert("Please fill Name, Budget and Main Use.");
            return;
        }

        alert(
            `Thanks ${name}! Your PC build enquiry is received.\nBudget: ₹${budget}\nUse: ${use}\nNotes: ${notes || "N/A"}`
        );

        buildPcForm.reset();
    });
}

// ========== FOOTER YEAR ==========
const yearSpan = document.getElementById("year");
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}
