
document.addEventListener("DOMContentLoaded", () => {

    // MOBILE NAVIGATION

    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".navbar nav");

    menuButton.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.textContent = isOpen ? "✕" : "☰";
    });

    // CLOSE MOBILE MENU AFTER CLICKING A LINK

    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navigation.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.textContent = "☰";
        });
    });

    // SMOOTH SCROLLING

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {

            const target = document.querySelector(
                link.getAttribute("href")
            );

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    // PHOTO LIGHTBOX

    const photos = document.querySelectorAll(
        ".photo-grid img, .category-card img, .hero-photo img, .about-image img"
    );

    const lightbox = document.createElement("div");

    lightbox.className = "photo-lightbox";

    lightbox.innerHTML = `
        <button class="lightbox-close" aria-label="Close photo">
            &times;
        </button>

        <img src="" alt="Enlarged ThriftBox photograph">

        <p>THRIFTBOX ★ HOBOKEN, NJ</p>
    `;

    document.body.appendChild(lightbox);

    const lightboxImage = lightbox.querySelector("img");
    const closeButton = lightbox.querySelector(".lightbox-close");

    photos.forEach(photo => {

        photo.style.cursor = "zoom-in";

        photo.addEventListener("click", () => {

            lightboxImage.src = photo.src;
            lightboxImage.alt = photo.alt;

            lightbox.classList.add("active");

            document.body.style.overflow = "hidden";

            closeButton.focus();
        });

    });

    function closeLightbox() {

        lightbox.classList.remove("active");

        document.body.style.overflow = "";

        lightboxImage.src = "";
    }

    closeButton.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeLightbox();
        }

    });

    // SCROLL REVEAL ANIMATIONS

    const sections = document.querySelectorAll(
        ".shop-section, .about-section, .gallery-section, .visit-section"
    );

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    sections.forEach(section => {

        section.classList.add("reveal");

        observer.observe(section);

    });

    // LAZY LOAD GALLERY PHOTOS

    document.querySelectorAll(".photo-grid img").forEach(photo => {
        photo.loading = "lazy";
    });

    console.log("THRIFTBOX ★ Vintage experience loaded!");

});
