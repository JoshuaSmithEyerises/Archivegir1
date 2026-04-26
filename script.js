// archivegir1 - shared scripts

document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById("menuToggle");
    const menuOverlay = document.getElementById("menuOverlay");
    const menuLinks = document.querySelectorAll("[data-menu-link]");

    // Get all dropdown toggles and submenus
    const portfolioToggle = document.getElementById("portfolioToggle");
    const portfolioSubmenu = document.getElementById("portfolioSubmenu");
    const aboutToggle = document.getElementById("aboutToggle");
    const aboutSubmenu = document.getElementById("aboutSubmenu");
    const commercialToggle = document.getElementById("commercialToggle");
    const commercialSubmenu = document.getElementById("commercialSubmenu");

    function setMenuState(isOpen) {
        menuToggle.classList.toggle("active", isOpen);
        menuOverlay.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuOverlay.setAttribute("aria-hidden", String(!isOpen));
        document.body.style.overflow = isOpen ? "hidden" : "";
    }

    function toggleMenu() {
        const isOpen = !menuOverlay.classList.contains("active");
        setMenuState(isOpen);
    }

    function toggleSubmenu(submenu) {
        if (submenu) {
            submenu.classList.toggle("active");
        }
    }

    if (menuToggle) {
        menuToggle.addEventListener("click", toggleMenu);
    }

    if (portfolioToggle) {
        portfolioToggle.addEventListener("click", (e) => {
            e.preventDefault();
            toggleSubmenu(portfolioSubmenu);
        });
    }

    if (aboutToggle) {
        aboutToggle.addEventListener("click", (e) => {
            e.preventDefault();
            toggleSubmenu(aboutSubmenu);
        });
    }

    if (commercialToggle) {
        commercialToggle.addEventListener("click", (e) => {
            e.preventDefault();
            toggleSubmenu(commercialSubmenu);
        });
    }

    if (menuOverlay) {
        menuOverlay.addEventListener("click", (event) => {
            if (event.target === menuOverlay) {
                setMenuState(false);
            }
        });
    }

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menuOverlay && menuOverlay.classList.contains("active")) {
            setMenuState(false);
        }
    });

    // Intersection observer for fade-in sections
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in-view");
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -60px 0px",
        }
    );

    document.querySelectorAll("section").forEach((section) => {
        observer.observe(section);
    });

    // Auto-show first section if it exists
    const firstSection = document.querySelector("section");
    if (firstSection) {
        firstSection.classList.add("in-view");
    }

    // Sparkle effect
    function createSparkle() {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        const sparkle = document.createElement("div");
        sparkle.className = "sparkle";
        sparkle.textContent = "✦";
        sparkle.style.left = `${Math.random() * window.innerWidth}px`;
        sparkle.style.top = `${Math.random() * window.innerHeight}px`;
        sparkle.style.fontSize = `${Math.random() * 8 + 8}px`;
        document.body.appendChild(sparkle);

        window.setTimeout(() => {
            sparkle.remove();
        }, 2800);
    }

    window.setInterval(createSparkle, 3200);
});
