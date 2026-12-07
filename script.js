
document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // EMAILJS CONFIGURATION
    // =========================

    const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
    const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";

    const ORDER_TEMPLATE_ID = "YOUR_ORDER_TEMPLATE_ID";
    const CONTACT_TEMPLATE_ID = "YOUR_CONTACT_TEMPLATE_ID";

    // Initialize EmailJS
    emailjs.init({
        publicKey: EMAILJS_PUBLIC_KEY
    });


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
        themeToggle.title = isDark
            ? "Switch to light mode"
            : "Switch to dark mode";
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
            const name = (card.dataset.name || "").toLowerCase();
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
        orderForm.addEventListener("submit", async event => {
            event.preventDefault();

            const submitButton = orderForm.querySelector(
                'button[type="submit"]'
            );

            const status = document.getElementById("orderMessage");

            const name = document.getElementById("customerName").value.trim();
            const email = document.getElementById("customerEmail").value.trim();
            const phone = document.getElementById("customerPhone").value.trim();
            const occasion = document.getElementById("occasion").value;
            const gift = document.getElementById("selectedGift").value;
            const quantity = document.getElementById("quantity").value;
            const date = document.getElementById("preferredDate").value;
            const details = document.getElementById("customDetails").value;
            const delivery = document.getElementById("delivery").value;

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = "Sending...";
            }

            if (status) {
                status.textContent = "Sending your order...";
            }

            try {
                await emailjs.send(
                    EMAILJS_SERVICE_ID,
                    ORDER_TEMPLATE_ID,
                    {
                        to_email: "cabaneladale01@gmail.com",
                        customer_name: name,
                        customer_email: email,
                        phone: phone,
                        occasion: occasion,
                        gift: gift || "Not specified",
                        quantity: quantity,
                        date: date || "Not specified",
                        delivery: delivery || "Not specified",
                        message: details || "None"
                    }
                );

                if (status) {
                    status.textContent =
                        "Your order inquiry was sent successfully!";
                }

                orderForm.reset();

            } catch (error) {
                console.error("Order email error:", error);

                if (status) {
                    status.textContent =
                        "Unable to send your order. Please try again.";
                }

            } finally {
                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.textContent = "Submit Order";
                }
            }
        });
    }


    // =========================
    // CONTACT FORM
    // =========================

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", async event => {
            event.preventDefault();

            const submitButton = contactForm.querySelector(
                'button[type="submit"]'
            );

            const status = document.getElementById("contactMessage");

            const name = document.getElementById("contactName").value.trim();
            const email = document.getElementById("contactEmail").value.trim();
            const subjectText = document.getElementById("contactSubject").value.trim();
            const message = document.getElementById("contactText").value.trim();

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = "Sending...";
            }

            if (status) {
                status.textContent = "Sending your message...";
            }

            try {
                await emailjs.send(
                    EMAILJS_SERVICE_ID,
                    CONTACT_TEMPLATE_ID,
                    {
                        to_email: "cabaneladale01@gmail.com",
                        customer_name: name,
                        customer_email: email,
                        subject: subjectText,
                        message: message
                    }
                );

                if (status) {
                    status.textContent =
                        "Your message was sent successfully!";
                }

                contactForm.reset();

            } catch (error) {
                console.error("Contact email error:", error);

                if (status) {
                    status.textContent =
                        "Unable to send your message. Please try again.";
                }

            } finally {
                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.textContent = "Send Message";
                }
            }
        });
    }

});
