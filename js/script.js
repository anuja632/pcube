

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






/* =========================================================
   PCUBE — GALLERY
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const gallerySection =
        document.getElementById("gallery");

    const slider =
        document.getElementById("gallerySlider");

    const prevBtn =
        document.getElementById("galleryPrev");

    const nextBtn =
        document.getElementById("galleryNext");

    const dotsContainer =
        document.getElementById("galleryDots");


    /* =====================================================
       LIGHTBOX ELEMENTS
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


    /* =====================================================
       SAFETY CHECK
    ===================================================== */

    if (
        !gallerySection ||
        !slider ||
        !prevBtn ||
        !nextBtn ||
        !dotsContainer
    ) {
        return;
    }


    const items =
        Array.from(
            slider.querySelectorAll(
                ".gallery-item"
            )
        );


    if (!items.length) {
        return;
    }


    /* =====================================================
       SETTINGS
    ===================================================== */

    const AUTOPLAY_DELAY = 3500;


    let currentIndex = 0;

    let autoplayTimer = null;

    let isHovering = false;

    let isTouching = false;

    let isLightboxOpen = false;

    let galleryVisible = false;


    /* =====================================================
       CREATE DOTS
    ===================================================== */

    items.forEach(function (item, index) {

        const dot =
            document.createElement("button");

        dot.type = "button";

        dot.className =
            "gallery-dot";


        dot.setAttribute(
            "aria-label",
            "Go to gallery image " +
            (index + 1)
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
        Array.from(
            dotsContainer.querySelectorAll(
                ".gallery-dot"
            )
        );


    /* =====================================================
       GET SLIDE POSITION
    ===================================================== */

    function getSlidePosition(index) {

        if (!items[index]) {
            return 0;
        }


        return (
            items[index].offsetLeft -
            slider.offsetLeft
        );

    }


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


        currentIndex = index;


        /*
         * IMPORTANT:
         *
         * We use scrollLeft instead of
         * scrollIntoView().
         *
         * This prevents the browser from
         * vertically jumping to the
         * gallery section.
         */

        slider.scrollTo({

            left:
                getSlidePosition(index),

            behavior:
                "smooth"

        });


        updateDots();

    }


    /* =====================================================
       NEXT
    ===================================================== */

    function nextSlide() {

        let nextIndex =
            currentIndex + 1;


        if (
            nextIndex >=
            items.length
        ) {

            nextIndex = 0;

        }


        goToSlide(nextIndex);

    }


    /* =====================================================
       PREVIOUS
    ===================================================== */

    function previousSlide() {

        let previousIndex =
            currentIndex - 1;


        if (
            previousIndex < 0
        ) {

            previousIndex =
                items.length - 1;

        }


        goToSlide(previousIndex);

    }


    /* =====================================================
       UPDATE DOTS
    ===================================================== */

    function updateDots() {

        dots.forEach(
            function (dot, index) {

                dot.classList.toggle(
                    "active",
                    index === currentIndex
                );

            }
        );

    }


    /* =====================================================
       DETECT CURRENT SLIDE
    ===================================================== */

    function detectCurrentSlide() {

        let closestIndex = 0;

        let closestDistance =
            Infinity;


        items.forEach(
            function (item, index) {

                const position =
                    item.offsetLeft -
                    slider.offsetLeft;


                const distance =
                    Math.abs(
                        slider.scrollLeft -
                        position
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

            }
        );


        currentIndex =
            closestIndex;


        updateDots();

    }


    /* =====================================================
       AUTOPLAY
    ===================================================== */

    function startAutoplay() {

        stopAutoplay();


        /*
         * Only autoplay when the
         * gallery is actually visible.
         */

        if (!galleryVisible) {
            return;
        }


        autoplayTimer =
            setInterval(
                function () {

                    if (
                        isHovering ||
                        isTouching ||
                        isLightboxOpen ||
                        !galleryVisible
                    ) {

                        return;

                    }


                    nextSlide();

                },
                AUTOPLAY_DELAY
            );

    }


    function stopAutoplay() {

        if (
            autoplayTimer !== null
        ) {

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
       HOVER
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
       TOUCH
    ===================================================== */

    slider.addEventListener(
        "touchstart",
        function () {

            isTouching = true;

            stopAutoplay();

        },
        {
            passive: true
        }
    );


    slider.addEventListener(
        "touchend",
        function () {

            isTouching = false;

            restartAutoplay();

        },
        {
            passive: true
        }
    );


    /* =====================================================
       MOUSE DRAG SUPPORT
    ===================================================== */

    let isDragging = false;

    let dragStartX = 0;

    let dragStartScroll = 0;


    slider.addEventListener(
        "mousedown",
        function (event) {

            isDragging = true;

            dragStartX =
                event.pageX;

            dragStartScroll =
                slider.scrollLeft;

            stopAutoplay();

        }
    );


    window.addEventListener(
        "mousemove",
        function (event) {

            if (!isDragging) {
                return;
            }


            const distance =
                event.pageX -
                dragStartX;


            slider.scrollLeft =
                dragStartScroll -
                distance;

        }
    );


    window.addEventListener(
        "mouseup",
        function () {

            if (!isDragging) {
                return;
            }


            isDragging = false;


            detectCurrentSlide();


            restartAutoplay();

        }
    );


    /* =====================================================
       SCROLL
    ===================================================== */

    let scrollTimeout = null;


    slider.addEventListener(
        "scroll",
        function () {

            clearTimeout(
                scrollTimeout
            );


            scrollTimeout =
                setTimeout(
                    function () {

                        detectCurrentSlide();

                    },
                    80
                );

        },
        {
            passive: true
        }
    );


    /* =====================================================
       BUTTONS
    ===================================================== */

    prevBtn.addEventListener(
        "click",
        function () {

            previousSlide();

            restartAutoplay();

        }
    );


    nextBtn.addEventListener(
        "click",
        function () {

            nextSlide();

            restartAutoplay();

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

            image:
                image
                    ? image.currentSrc ||
                      image.src
                    : "",

            alt:
                image
                    ? image.alt
                    : "",

            title:
                title
                    ? title.textContent.trim()
                    : ""

        };

    }


    /* =====================================================
       OPEN LIGHTBOX
    ===================================================== */

    function openLightbox(index) {

        if (
            index < 0 ||
            index >= items.length
        ) {
            return;
        }


        currentIndex =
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
            String(index + 1)
                .padStart(2, "0")
            +
            " / "
            +
            String(items.length)
                .padStart(2, "0");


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


        /*
         * Move keyboard focus to close
         * button for accessibility.
         */

        lightboxClose.focus();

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

        let nextIndex =
            currentIndex + 1;


        if (
            nextIndex >=
            items.length
        ) {

            nextIndex = 0;

        }


        openLightbox(
            nextIndex
        );

    }


    /* =====================================================
       LIGHTBOX PREVIOUS
    ===================================================== */

    function showPreviousImage() {

        let previousIndex =
            currentIndex - 1;


        if (
            previousIndex < 0
        ) {

            previousIndex =
                items.length - 1;

        }


        openLightbox(
            previousIndex
        );

    }


    /* =====================================================
       IMAGE CLICK
    ===================================================== */

    items.forEach(
        function (item, index) {

            item.addEventListener(
                "click",
                function () {

                    /*
                     * Ignore click after dragging.
                     */

                    if (isDragging) {
                        return;
                    }


                    openLightbox(index);

                }
            );

        }
    );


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
       CLOSE BACKDROP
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

            if (!isLightboxOpen) {
                return;
            }


            if (
                event.key ===
                "Escape"
            ) {

                event.preventDefault();

                closeLightbox();

                return;

            }


            if (
                event.key ===
                "ArrowRight"
            ) {

                event.preventDefault();

                showNextImage();

            }


            if (
                event.key ===
                "ArrowLeft"
            ) {

                event.preventDefault();

                showPreviousImage();

            }

        }
    );


    /* =====================================================
       GALLERY VISIBILITY
    ===================================================== */

    /*
     * This is important.
     *
     * Autoplay doesn't continuously run while
     * the user is somewhere else on the page.
     */

    if (
        "IntersectionObserver" in window
    ) {

        const observer =
            new IntersectionObserver(
                function (entries) {

                    entries.forEach(
                        function (entry) {

                            galleryVisible =
                                entry.isIntersecting;


                            if (
                                galleryVisible
                            ) {

                                startAutoplay();

                            } else {

                                stopAutoplay();

                            }

                        }
                    );

                },
                {
                    threshold: 0.2
                }
            );


        observer.observe(
            gallerySection
        );

    } else {

        galleryVisible = true;

        startAutoplay();

    }


    /* =====================================================
       RESIZE
    ===================================================== */

    window.addEventListener(
        "resize",
        function () {

            /*
             * Keep current slide
             * aligned after resizing.
             */

            slider.scrollLeft =
                getSlidePosition(
                    currentIndex
                );

        }
    );


    /* =====================================================
       INITIALIZE
    ===================================================== */

    currentIndex = 0;

    updateDots();

});

