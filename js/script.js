

// <!-- =========================================================
//      HERO FORM → WHATSAPP
// ========================================================= -->
document.addEventListener(
    "DOMContentLoaded",
    function () {

        const form =
            document.querySelector(
                ".hero-enquiry-form"
            );


        if (!form) return;


        form.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                const name =
                    form.elements["name"]
                        .value
                        .trim();


                const phone =
                    form.elements["phone"]
                        .value
                        .trim();


                const project =
                    form.elements["project"]
                        .value;


                const budget =
                    form.elements["budget"]
                        .value;


                /* NAME */

                if (name === "") {

                    alert(
                        "Please enter your name."
                    );

                    form.elements["name"].focus();

                    return;
                }


                /* PHONE */

                if (
                    !/^[6-9][0-9]{9}$/.test(
                        phone
                    )
                ) {

                    alert(
                        "Please enter a valid 10-digit mobile number."
                    );

                    form.elements["phone"].focus();

                    return;
                }


                /* PROJECT */

                if (project === "") {

                    alert(
                        "Please select a project."
                    );

                    form.elements["project"].focus();

                    return;
                }


                const message =
`Hello PCube Properties,

I am interested in your plotted development.

Name: ${name}
Mobile: ${phone}
Preferred Project: ${project}
Investment Budget: ${budget || "Not specified"}

Please share the project details, price list and site visit information.

Thank you.`;


                const whatsappNumber =
                    "918825869531";


                const whatsappURL =
                    "https://wa.me/" +
                    whatsappNumber +
                    "?text=" +
                    encodeURIComponent(
                        message
                    );


                form.reset();


                window.open(
                    whatsappURL,
                    "_blank"
                );

            }
        );

    }
);


// <!-- =========================================================
//      ABOUT ANIMATION
// ========================================================= -->



document.addEventListener(
    "DOMContentLoaded",
    function () {

        const elements =
            document.querySelectorAll(
                ".about-visual, .about-content, .why-pcube"
            );


        if (!elements.length) return;


        const observer =
            new IntersectionObserver(
                function (entries) {

                    entries.forEach(
                        function (entry) {

                            if (
                                entry.isIntersecting
                            ) {

                                entry.target.classList.add(
                                    "show"
                                );

                                observer.unobserve(
                                    entry.target
                                );

                            }

                        }
                    );

                },
                {
                    threshold: 0.15
                }
            );


        elements.forEach(
            function (element) {

                observer.observe(
                    element
                );

            }
        );

    }
);

// <!-- =========================================================
//      ABOUT COUNTERS
// ========================================================= -->



document.addEventListener(
    "DOMContentLoaded",
    function () {

        const counters =
            document.querySelectorAll(
                ".about-stat .counter"
            );


        const aboutSection =
            document.querySelector(
                ".pcube-about"
            );


        if (
            !counters.length ||
            !aboutSection
        ) {
            return;
        }


        function animateCounter(
            counter
        ) {

            const target =
                parseInt(
                    counter.getAttribute(
                        "data-target"
                    ),
                    10
                );


            if (isNaN(target)) return;


            const duration = 1800;

            const startTime =
                performance.now();


            function updateCounter(
                currentTime
            ) {

                const elapsed =
                    currentTime -
                    startTime;


                const progress =
                    Math.min(
                        elapsed /
                        duration,
                        1
                    );


                const easedProgress =
                    1 -
                    Math.pow(
                        1 - progress,
                        3
                    );


                const currentValue =
                    Math.floor(
                        target *
                        easedProgress
                    );


                counter.textContent =
                    currentValue.toLocaleString();


                if (
                    progress < 1
                ) {

                    requestAnimationFrame(
                        updateCounter
                    );

                } else {

                    counter.textContent =
                        target.toLocaleString();

                }

            }


            requestAnimationFrame(
                updateCounter
            );

        }


        const observer =
            new IntersectionObserver(
                function (
                    entries,
                    observer
                ) {

                    entries.forEach(
                        function (entry) {

                            if (
                                entry.isIntersecting
                            ) {

                                counters.forEach(
                                    function (
                                        counter
                                    ) {

                                        animateCounter(
                                            counter
                                        );

                                    }
                                );


                                observer.unobserve(
                                    entry.target
                                );

                            }

                        }
                    );

                },
                {
                    threshold: 0.25
                }
            );


        observer.observe(
            aboutSection
        );

    }
);






document.addEventListener("DOMContentLoaded", function () {

    const slider =
        document.getElementById("gallerySlider");

    const prevBtn =
        document.getElementById("galleryPrev");

    const nextBtn =
        document.getElementById("galleryNext");

    const dotsContainer =
        document.getElementById("galleryDots");


    /* =====================================================
       LIGHTBOX
    ===================================================== */

    const lightbox =
        document.getElementById("galleryLightbox");

    const lightboxImage =
        document.getElementById("galleryLightboxImage");

    const lightboxClose =
        document.getElementById("galleryLightboxClose");

    const lightboxPrev =
        document.getElementById("galleryLightboxPrev");

    const lightboxNext =
        document.getElementById("galleryLightboxNext");

    const lightboxNumber =
        document.getElementById("galleryLightboxNumber");

    const lightboxTitle =
        document.getElementById("galleryLightboxTitle");


    if (!slider) return;


    const items =
        slider.querySelectorAll(".gallery-item");


    if (!items.length) return;


    let currentLightboxIndex = 0;

    let autoplayTimer = null;

    let isHovering = false;

    let isLightboxOpen = false;


    /* =====================================================
       SETTINGS
    ===================================================== */

    const AUTOPLAY_DELAY = 3500;


    /* =====================================================
       CREATE DOTS
    ===================================================== */

    items.forEach(function (item, index) {

        const dot =
            document.createElement("button");

        dot.type = "button";

        dot.className = "gallery-dot";

        dot.setAttribute(
            "aria-label",
            "Go to gallery image " + (index + 1)
        );


        dot.addEventListener(
            "click",
            function () {

                goToSlide(index);

                restartAutoplay();

            }
        );


        dotsContainer.appendChild(dot);

    });


    const dots =
        dotsContainer.querySelectorAll(
            ".gallery-dot"
        );


    /* =====================================================
       GO TO SLIDE
    ===================================================== */

    function goToSlide(index) {

        if (index < 0) {
            index = items.length - 1;
        }

        if (index >= items.length) {
            index = 0;
        }


        items[index].scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "start"
        });

    }


    /* =====================================================
       NEXT SLIDE - LOOP
    ===================================================== */

    function nextSlide() {

        const currentIndex =
            getCurrentSlideIndex();


        let nextIndex =
            currentIndex + 1;


        /*
         * Infinite loop
         */

        if (nextIndex >= items.length) {

            nextIndex = 0;

        }


        goToSlide(nextIndex);

    }


    /* =====================================================
       PREVIOUS SLIDE - LOOP
    ===================================================== */

    function previousSlide() {

        const currentIndex =
            getCurrentSlideIndex();


        let previousIndex =
            currentIndex - 1;


        /*
         * Infinite loop
         */

        if (previousIndex < 0) {

            previousIndex =
                items.length - 1;

        }


        goToSlide(previousIndex);

    }


    /* =====================================================
       GET CURRENT SLIDE
    ===================================================== */

    function getCurrentSlideIndex() {

        let closestIndex = 0;

        let closestDistance =
            Infinity;


        items.forEach(function (
            item,
            index
        ) {

            const distance =
                Math.abs(
                    item.offsetLeft -
                    slider.scrollLeft
                );


            if (
                distance <
                closestDistance
            ) {

                closestDistance =
                    distance;

                closestIndex =
                    index;

            }

        });


        return closestIndex;

    }


    /* =====================================================
       AUTOPLAY
    ===================================================== */

    function startAutoplay() {

        stopAutoplay();


        autoplayTimer =
            setInterval(function () {

                /*
                 * Don't autoplay while
                 * lightbox is open.
                 */

                if (
                    isHovering ||
                    isLightboxOpen
                ) {
                    return;
                }


                nextSlide();

            }, AUTOPLAY_DELAY);

    }


    function stopAutoplay() {

        if (autoplayTimer) {

            clearInterval(
                autoplayTimer
            );

            autoplayTimer = null;

        }

    }


    function restartAutoplay() {

        stopAutoplay();

        startAutoplay();

    }


    /* =====================================================
       PAUSE ON HOVER
    ===================================================== */

    const sliderWrapper =
        document.querySelector(
            ".gallery-slider-wrapper"
        );


    if (sliderWrapper) {

        sliderWrapper.addEventListener(
            "mouseenter",
            function () {

                isHovering = true;

                stopAutoplay();

            }
        );


        sliderWrapper.addEventListener(
            "mouseleave",
            function () {

                isHovering = false;

                startAutoplay();

            }
        );

    }


    /* =====================================================
       PAUSE ON TOUCH
    ===================================================== */

    slider.addEventListener(
        "touchstart",
        function () {

            stopAutoplay();

        },
        {
            passive: true
        }
    );


    slider.addEventListener(
        "touchend",
        function () {

            restartAutoplay();

        },
        {
            passive: true
        }
    );


    /* =====================================================
       LIGHTBOX DATA
    ===================================================== */

    function getImageData(index) {

        const item =
            items[index];

        const image =
            item.querySelector("img");

        const title =
            item.querySelector(
                ".gallery-caption h3"
            );


        return {

            image: image
                ? image.src
                : "",

            alt: image
                ? image.alt
                : "",

            title: title
                ? title.textContent.trim()
                : ""

        };

    }


    /* =====================================================
       OPEN LIGHTBOX
    ===================================================== */

    function openLightbox(index) {

        currentLightboxIndex =
            index;


        const data =
            getImageData(index);


        lightboxImage.src =
            data.image;

        lightboxImage.alt =
            data.alt;

        lightboxTitle.textContent =
            data.title;


        lightboxNumber.textContent =
            String(index + 1).padStart(2, "0")
            +
            " / "
            +
            String(items.length).padStart(2, "0");


        lightbox.classList.add(
            "active"
        );


        lightbox.setAttribute(
            "aria-hidden",
            "false"
        );


        document.body.classList.add(
            "gallery-lightbox-open"
        );


        isLightboxOpen = true;

        stopAutoplay();

    }


    /* =====================================================
       CLOSE LIGHTBOX
    ===================================================== */

    function closeLightbox() {

        lightbox.classList.remove(
            "active"
        );


        lightbox.setAttribute(
            "aria-hidden",
            "true"
        );


        document.body.classList.remove(
            "gallery-lightbox-open"
        );


        isLightboxOpen = false;


        lightboxImage.src = "";


        restartAutoplay();

    }


    /* =====================================================
       LIGHTBOX NEXT
    ===================================================== */

    function showNextImage() {

        currentLightboxIndex++;


        if (
            currentLightboxIndex >=
            items.length
        ) {

            currentLightboxIndex = 0;

        }


        openLightbox(
            currentLightboxIndex
        );

    }


    /* =====================================================
       LIGHTBOX PREVIOUS
    ===================================================== */

    function showPreviousImage() {

        currentLightboxIndex--;


        if (
            currentLightboxIndex < 0
        ) {

            currentLightboxIndex =
                items.length - 1;

        }


        openLightbox(
            currentLightboxIndex
        );

    }


    /* =====================================================
       IMAGE CLICK
    ===================================================== */

    items.forEach(function (
        item,
        index
    ) {

        item.addEventListener(
            "click",
            function () {

                openLightbox(index);

            }
        );

    });


    /* =====================================================
       LIGHTBOX BUTTONS
    ===================================================== */

    lightboxClose.addEventListener(
        "click",
        closeLightbox
    );


    lightboxPrev.addEventListener(
        "click",
        showPreviousImage
    );


    lightboxNext.addEventListener(
        "click",
        showNextImage
    );


    /* =====================================================
       BACKDROP CLOSE
    ===================================================== */

    lightbox.addEventListener(
        "click",
        function (event) {

            if (
                event.target ===
                lightbox
            ) {

                closeLightbox();

            }

        }
    );


    /* =====================================================
       KEYBOARD
    ===================================================== */

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                !isLightboxOpen
            ) {
                return;
            }


            if (
                event.key === "Escape"
            ) {

                closeLightbox();

            }


            if (
                event.key === "ArrowRight"
            ) {

                showNextImage();

            }


            if (
                event.key === "ArrowLeft"
            ) {

                showPreviousImage();

            }

        }
    );


    /* =====================================================
       UPDATE DOTS
    ===================================================== */

    function updateDots() {

        const currentIndex =
            getCurrentSlideIndex();


        dots.forEach(function (
            dot,
            index
        ) {

            dot.classList.toggle(
                "active",
                index === currentIndex
            );

        });

    }


    /* =====================================================
       PREVIOUS BUTTON
    ===================================================== */

    prevBtn.addEventListener(
        "click",
        function () {

            previousSlide();

            restartAutoplay();

        }
    );


    /* =====================================================
       NEXT BUTTON
    ===================================================== */

    nextBtn.addEventListener(
        "click",
        function () {

            nextSlide();

            restartAutoplay();

        }
    );


    /* =====================================================
       SLIDER SCROLL
    ===================================================== */

    slider.addEventListener(
        "scroll",
        updateDots,
        {
            passive: true
        }
    );


    /* =====================================================
       INITIALIZE
    ===================================================== */

    updateDots();

    startAutoplay();

});
