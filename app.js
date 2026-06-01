document.addEventListener("DOMContentLoaded", () => {


    const state = {
        theme: localStorage.getItem("cadio-theme") || "dark"
    };

    // Initialize Theme
    const htmlEl = document.documentElement;
    const themeSwitcher = document.getElementById("theme-switcher");
    const moonIcon = themeSwitcher.querySelector(".moon-icon");
    const sunIcon = themeSwitcher.querySelector(".sun-icon");

    function applyTheme(theme) {
        htmlEl.setAttribute("data-theme", theme);
        localStorage.setItem("cadio-theme", theme);
        state.theme = theme;

        if (theme === "light") {
            moonIcon.style.display = "none";
            sunIcon.style.display = "block";
        } else {
            moonIcon.style.display = "block";
            sunIcon.style.display = "none";
        }
    }

    applyTheme(state.theme);

    themeSwitcher.addEventListener("click", () => {
        const nextTheme = state.theme === "dark" ? "light" : "dark";
        applyTheme(nextTheme);
        showToast("Theme Preference Changed", `Switched to ${nextTheme === "dark" ? "Dark Mode" : "Light Mode"} successfully.`, "success");
    });

    // ==========================================================================
    // 2. STICKY HEADER NAVIGATION & SCROLL LINK TRACKING (Scroll Spy)
    // ==========================================================================
    const header = document.querySelector(".sticky-nav");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section");

    window.addEventListener("scroll", () => {
        // Sticky scrolled header styling
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

        // Scroll Spy active navigation state
        let currentSectionId = "home";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 180;
            if (window.scrollY >= sectionTop) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    });

    // ==========================================================================
    // 3. MOBILE MENU DRAWER OVERLAY
    // ==========================================================================
    const mobileToggle = document.getElementById("mobile-menu-toggle");
    const mobileClose = document.getElementById("mobile-menu-close");
    const mobileDrawer = document.getElementById("mobile-nav-drawer");
    const drawerLinks = document.querySelectorAll(".drawer-link");

    function openMobileDrawer() {
        mobileDrawer.classList.add("open");
    }

    function closeMobileDrawer() {
        mobileDrawer.classList.remove("open");
    }

    mobileToggle.addEventListener("click", openMobileDrawer);
    mobileClose.addEventListener("click", closeMobileDrawer);
    drawerLinks.forEach(link => link.addEventListener("click", closeMobileDrawer));

    // ==========================================================================
    // 4. RAJ R. SHARMA DIGITAL BUSINESS CARD INTERACTIVE EFFECTS
    // ==========================================================================
    const cardEl = document.getElementById("raj-digital-card");
    const downloadVCardBtn = document.getElementById("card-vcard-btn");
    const shareCardBtn = document.getElementById("card-share-btn");

    // Click triggers
    document.getElementById("card-trigger-phone").addEventListener("click", () => {
        showToast("Calling Hotline", "Dialing Raj R. Sharma direct hotline (+91 7666 090 953)...", "success");
    });

    document.getElementById("card-trigger-email").addEventListener("click", () => {
        showToast("Composing Email", "Redirecting to email client (mailto:rs@cadio.in)...", "success");
    });

    // 3D card tilt mouse interaction (High-Fidelity)
    if (cardEl) {
        cardEl.addEventListener("mousemove", (e) => {
            const rect = cardEl.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position inside card
            const y = e.clientY - rect.top; // y position inside card

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((centerY - y) / centerY) * 10; // max 10 degree tilt
            const rotateY = ((x - centerX) / centerX) * 10;

            cardEl.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
            cardEl.style.boxShadow = `${-rotateY * 2}px ${rotateX * 2}px 30px rgba(0, 0, 0, 0.25)`;
        });

        cardEl.addEventListener("mouseleave", () => {
            cardEl.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0)";
            cardEl.style.boxShadow = "0 20px 40px rgba(0,0,0,0.15)";
        });
    }

    // Dynamic vCard Generation Engine
    downloadVCardBtn.addEventListener("click", () => {
        try {
            // Emulate RFC 6350 standard vCard payload
            const vCardData = [
                "BEGIN:VCARD",
                "VERSION:3.0",
                "N:Sharma;Raj;R.;;",
                "FN:Raj R. Sharma",
                "ORG:CADIO Solutions LLP",
                "TITLE:Technical Evangelist",
                "TEL;TYPE=CELL,VOICE;VALUE=uri:tel:+917666090953",
                "EMAIL;TYPE=PREF,INTERNET:rs@cadio.in",
                "ADR;TYPE=WORK,POSTAL;LABEL=\"Mumbai, India\":;;CADIO Solutions LLP - Mumbai;Mumbai;Maharashtra;;India",
                "URL:https://3dengg.com/",
                "REV:" + new Date().toISOString(),
                "END:VCARD"
            ].join("\r\n");

            const blob = new Blob([vCardData], { type: "text/vcard;charset=utf-8" });
            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", "Raj_R_Sharma_CADIO.vcf");
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);

            showToast("Contact Saved", "Raj R. Sharma's technical business card downloaded (VCF structure).", "success");
        } catch (err) {
            showToast("Download Failed", "Browser constraints prevented contact compile.", "error");
        }
    });

    // Share Card clipboard copy
    shareCardBtn.addEventListener("click", () => {
        const dummyUrl = window.location.href;
        navigator.clipboard.writeText(dummyUrl).then(() => {
            showToast("Link Copied", "CADIO website connection link saved to clipboard.", "success");
        }).catch(() => {
            showToast("Copy Failed", "Action blocked by browser security.", "error");
        });
    });

    // ==========================================================================
    // 5. TOAST NOTIFICATION DRAWER MANAGER
    // ==========================================================================
    const toastWrapper = document.getElementById("corporate-toast-drawer");

    function showToast(title, description, type = "success") {
        const toastCard = document.createElement("div");
        toastCard.className = `toast-card ${type}`;

        let iconClass = "fa-solid fa-circle-check";
        if (type === "error") iconClass = "fa-solid fa-triangle-exclamation";
        if (type === "info") iconClass = "fa-solid fa-circle-info";

        toastCard.innerHTML = `
            <div class="toast-icon"><i class="${iconClass}"></i></div>
            <div class="toast-content">
                <span class="toast-title">${title}</span>
                <span class="toast-desc">${description}</span>
            </div>
            <button class="toast-close">&times;</button>
        `;

        toastWrapper.appendChild(toastCard);

        // Bind close button
        const closeBtn = toastCard.querySelector(".toast-close");
        closeBtn.addEventListener("click", () => removeToast(toastCard));

        // Auto remove after 4.5 seconds
        setTimeout(() => {
            if (toastCard.parentNode) {
                removeToast(toastCard);
            }
        }, 4500);
    }

    function removeToast(card) {
        card.classList.add("slide-out");
        card.addEventListener("animationend", () => {
            if (card.parentNode) {
                card.parentNode.removeChild(card);
            }
        });
    }
});