
document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // LIGHT AND DARK MODE
    // =========================

    const themeToggle = document.getElementById("themeToggle");

    const savedTheme = localStorage.getItem("wrapture-theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }

    function updateThemeButton() {
        if (!themeToggle) return;

        const isDark = document.body.classList.contains("dark-mode");

        themeToggle.textContent = isDark ? "☀️" : "🌙";
        themeToggle.title = isDark ? "Switch to light mode" : "Switch to dark mode";
    }

    updateThemeButton();

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");

            const isDark = document.body.classList.contains("dark-mode");

            localStorage.setItem(
                "wrapture-theme",
                isDark ? "dark" : "light"
            );

            updateThemeButton();
        });
    }


    // =========================
    // MOBILE NAVIGATION
    // =========================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("open");
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
            });
        });
    }


    // =========================
    // FOOTER YEAR
    // =========================

    document.querySelectorAll(".year").forEach(element => {
        element.textContent = new Date().getFullYear();
    });


    // =========================
    // PRODUCT SEARCH AND FILTER
    // =========================

    const productSearch = document.getElementById("productSearch");
    const categoryFilter = document.getElementById("categoryFilter");

    function filterProducts() {
        if (!productSearch || !categoryFilter) return;

        const searchTerm = productSearch.value.toLowerCase();
        const selectedCategory = categoryFilter.value;

        let visibleCount = 0;

        document.querySelectorAll(".product-card").forEach(card => {
            const name = card.dataset.name.toLowerCase();
            const category = card.dataset.category;

            const matchesSearch = name.includes(searchTerm);

            const matchesCategory =
                selectedCategory === "all" ||
                category === selectedCategory;

            const showProduct = matchesSearch && matchesCategory;

            card.hidden = !showProduct;

            if (showProduct) {
                visibleCount++;
            }
        });

        const noProducts = document.getElementById("noProducts");

        if (noProducts) {
            noProducts.hidden = visibleCount !== 0;
        }
    }

    if (productSearch && categoryFilter) {
        productSearch.addEventListener("input", filterProducts);
        categoryFilter.addEventListener("change", filterProducts);
    }


    // =========================
    // PRODUCT INQUIRY BUTTONS
    // =========================

    document.querySelectorAll(".inquire-button").forEach(button => {
        button.addEventListener("click", () => {
            const productName = button.dataset.product;
            const selectedGift = document.getElementById("selectedGift");

            if (selectedGift) {
                selectedGift.value = productName;
            }
        });
    });


    // =========================
    // ORDER INQUIRY FORM
    // =========================

    const orderForm = document.getElementById("orderForm");

    if (orderForm) {
        orderForm.addEventListener("submit", event => {
            event.preventDefault();

            const name = document.getElementById("customerName").value.trim();
            const email = document.getElementById("customerEmail").value.trim();
            const phone = document.getElementById("customerPhone").value.trim();
            const occasion = document.getElementById("occasion").value;
            const gift = document.getElementById("selectedGift").value;
            const quantity = document.getElementById("quantity").value;
            const date = document.getElementById("preferredDate").value;
            const details = document.getElementById("customDetails").value;
            const delivery = document.getElementById("delivery").value;

            const subject = encodeURIComponent("Wrapture Order Inquiry");

            const body = encodeURIComponent(
                `ORDER INQUIRY\n\n` +
                `Name: ${name}\n` +
                `Email: ${email}\n` +
                `Phone: ${phone}\n` +
                `Occasion: ${occasion}\n` +
                `Gift: ${gift || "Not specified"}\n` +
                `Quantity: ${quantity}\n` +
                `Preferred Date: ${date || "Not specified"}\n` +
                `Pickup or Delivery: ${delivery || "Not specified"}\n\n` +
                `Customization Details:\n${details || "None"}`
            );

            document.getElementById("orderMessage").textContent =
                "Opening your email application to send your inquiry...";

            window.location.href =
                `mailto:cabaneladale01@gmail.com?subject=${subject}&body=${body}`;
        });
    }


    // =========================
    // CONTACT FORM
    // =========================

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", event => {
            event.preventDefault();

            const name = document.getElementById("contactName").value.trim();
            const email = document.getElementById("contactEmail").value.trim();
            const subjectText = document.getElementById("contactSubject").value.trim();
            const message = document.getElementById("contactText").value.trim();

            const subject = encodeURIComponent(
                "Website Message: " + subjectText
            );

            const body = encodeURIComponent(
                `Name: ${name}\n` +
                `Email: ${email}\n\n` +
                `Message:\n${message}`
            );

            document.getElementById("contactMessage").textContent =
                "Opening your email application...";

            window.location.href =
                `mailto:cabaneladale01@gmail.com?subject=${subject}&body=${body}`;
        });
    }

});
