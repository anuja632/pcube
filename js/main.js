/* ==========================================================================
   PCUBE LUXURY REAL ESTATE
   MAIN INTERACTIVE CONTROLLER
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {

    "use strict";


    /* =========================================================
       1. PRELOADER
    ========================================================= */

    window.addEventListener("load", function () {

        const preloader =
            document.getElementById("preloader");

        if (!preloader) return;

        setTimeout(function () {

            preloader.classList.add("loaded");

        }, 500);

    });


    /* =========================================================
       2. NAVBAR
    ========================================================= */

    const navbar =
        document.querySelector(".navbar");

    const mobileToggle =
        document.querySelector(".mobile-toggle");

    const navMenuWrapper =
        document.querySelector(".nav-menu-wrapper");

    const navOverlay =
        document.querySelector(".nav-overlay");

    const mobileClose =
        document.querySelector(".mobile-close");

    const navLinks =
        document.querySelectorAll(".nav-link");


    /* -------------------------
       Navbar Scroll
    ------------------------- */

    function handleScroll() {

        if (!navbar) return;

        if (window.scrollY > 30) {

            navbar.classList.add("scrolled");

        } else {

            navbar.classList.remove("scrolled");

        }

    }


    window.addEventListener(
        "scroll",
        handleScroll,
        { passive: true }
    );

    handleScroll();


    /* -------------------------
       Mobile Menu
    ------------------------- */

    function openMenu() {

        if (!mobileToggle || !navMenuWrapper) return;

        mobileToggle.classList.add("open");

        mobileToggle.setAttribute(
            "aria-expanded",
            "true"
        );

        navMenuWrapper.classList.add("open");
        navMenuWrapper.classList.add("active");

        if (navOverlay) {

            navOverlay.classList.add("open");
            navOverlay.classList.add("active");

        }

        document.body.classList.add("menu-open");

    }


    function closeMenu() {

        if (!mobileToggle || !navMenuWrapper) return;

        mobileToggle.classList.remove("open");

        mobileToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        navMenuWrapper.classList.remove("open");
        navMenuWrapper.classList.remove("active");

        if (navOverlay) {

            navOverlay.classList.remove("open");
            navOverlay.classList.remove("active");

        }

        document.body.classList.remove("menu-open");

    }


    if (mobileToggle && navMenuWrapper) {

        mobileToggle.addEventListener(
            "click",
            function () {

                if (
                    navMenuWrapper.classList.contains("open") ||
                    navMenuWrapper.classList.contains("active")
                ) {

                    closeMenu();

                } else {

                    openMenu();

                }

            }
        );

    }


    if (mobileClose) {

        mobileClose.addEventListener(
            "click",
            closeMenu
        );

    }


    if (navOverlay) {

        navOverlay.addEventListener(
            "click",
            closeMenu
        );

    }


    navLinks.forEach(function (link) {

        link.addEventListener(
            "click",
            function () {

                navLinks.forEach(function (item) {

                    item.classList.remove("active");

                });

                this.classList.add("active");

                closeMenu();

            }
        );

    });


    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape" &&
                navMenuWrapper &&
                (
                    navMenuWrapper.classList.contains("open") ||
                    navMenuWrapper.classList.contains("active")
                )
            ) {

                closeMenu();

            }

        }
    );


    window.addEventListener(
        "resize",
        function () {

            if (window.innerWidth > 850) {

                closeMenu();

            }

        }
    );


    /* =========================================================
       3. ABOUT COUNTERS
    ========================================================= */

    const counters =
        document.querySelectorAll(
            ".about-stat .counter"
        );

    const aboutSection =
        document.querySelector(".pcube-about");


    if (
        counters.length > 0 &&
        aboutSection
    ) {

        let countersAnimated = false;


        function animateCounter(counter) {

            const target =
                parseInt(
                    counter.getAttribute("data-target"),
                    10
                );

            if (isNaN(target)) return;


            const duration = 1800;

            const startTime =
                performance.now();


            function updateCounter(currentTime) {

                const elapsed =
                    currentTime - startTime;

                const progress =
                    Math.min(
                        elapsed / duration,
                        1
                    );


                const easedProgress =
                    1 - Math.pow(
                        1 - progress,
                        3
                    );


                const currentValue =
                    Math.floor(
                        target * easedProgress
                    );


                counter.textContent =
                    currentValue.toLocaleString();


                if (progress < 1) {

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


        const aboutObserver =
            new IntersectionObserver(
                function (entries) {

                    entries.forEach(
                        function (entry) {

                            if (
                                entry.isIntersecting &&
                                !countersAnimated
                            ) {

                                countersAnimated = true;

                                counters.forEach(
                                    function (counter) {

                                        animateCounter(
                                            counter
                                        );

                                    }
                                );

                            }

                        }
                    );

                },
                {
                    threshold: 0.25
                }
            );


        aboutObserver.observe(
            aboutSection
        );

    }


    /* =========================================================
       4. PROJECT DETAILS MODAL
    ========================================================= */


    const projectData = {

     "1": {

    name: "Barath Avenue",

    location:
        "Near IT Park, Keeranatham",

    price:
        "₹75 Lakhs*",

    size:
        "988 sq.ft Land | 1,396 sq.ft Building",

    status:
        "3 BHK House",

    img:
        "https://lh3.googleusercontent.com/gps-cs-s/AHRPTWkBGfXUkguv4U5Q70kMjdhlOpgdSCJtMYOO8wWPbWoGw1GrSaelaRiMHTL6iub2LuC_olrXuDZ98VqEjOREofuTFhZbKaSQBiEg2nPEkpHD8ZzAp7Q_QUdp-2rIYlK4gFxdH9EH1nhV0bo=s1360-w1360-h1020-rw",
video:
        "images/barth.mp4",
    desc:
        "Barath Avenue offers a well-planned 3 BHK house near IT Park, Keeranatham, with 1,396 sq.ft of building area on 988 sq.ft of land. The home is designed with spacious living areas, comfortable bedrooms, attached bathrooms, dressing space, a generous portico, borewell connection, and an outer staircase.",

    highlights: [

        "3 BHK House",

        "1,396 sq.ft Building Area",

        "988 sq.ft Land Area",

        "Hall – 16' × 10'",

        "Kitchen & Dining – 16' × 10'",

        "Master Bedroom – 16' × 10' with Attached Bath & Dressing",

        "Bedroom 2 – 10' × 10' with Attached Bathroom",

        "Bedroom 3 – 10' × 10'",

        "Portico – 16'3\" × 12'",

        "Outer Bathroom",

        "Borewell Connection",

        "Outer Staircase"

    ]

},

"2": {

    name:
        "Castle Grande",

    location:
        "Vellakinar, Vattamalaipalayam, Coimbatore",

    price:
        "2 BHK ₹79 Lakhs* | 3 BHK ₹98 Lakhs*",

    size:
        "2 & 3 BHK Houses",

    status:
        "New Launch",

    img:
        "images/project-2.jpg",

    video:
        "images/castle.mp4",

    desc:
        "Castle Grande is a thoughtfully planned premium residential community at Vellakinar, Vattamalaipalayam in Coimbatore. The project combines excellent connectivity, quality infrastructure, and a peaceful environment, offering a modern, comfortable, and secure lifestyle for homeowners and investors.",

    highlights: [

        "2 BHK Houses Starting from ₹79 Lakhs*",

        "3 BHK Houses Starting from ₹98 Lakhs*",

        "Grand Entrance",

        "30' & 33' Feet Tar Roads",

        "Solar Street Lights",

        "Storm Water Drainage",

        "24/7 Security",

        "Individual Pipe Lines",

        "Walking Track",

        "Kids' Play Area",

        "CCTV Live Tracking",

        "Solar Electric Fencing",

        "Vinayagar Temple",

        "Avenue Plantation",

        "Drip Irrigation",

        "Compound Wall",

        "Security Gate"

    ]

},


        "3": {

            name:
                "PCube Eco Vista",

            location:
                "Tech Hub Boulevard",

            price:
                "₹38 Lakhs*",

            size:
                "1,200 – 2,400 sq.ft",

            status:
                "Ready for Registration",

            img:
                "images/project-3.jpg",

            desc:
                "PCube Eco Vista is an eco-centric plotted development located close to major IT and business parks. Ideal for technology professionals and smart land investors seeking sustainable infrastructure.",

            highlights: [

                "Adjacent to Major IT Hubs",

                "Rainwater Harvesting",

                "Bank Loan Approved",

                "Pre-Demarcated Plots"

            ]

        }

    };


    /* =========================================================
       MODAL ELEMENTS
    ========================================================= */

    const projectModalBackdrop =
        document.getElementById(
            "projectModalBackdrop"
        );

    const projectModal =
        document.querySelector(
            "#projectModalBackdrop .project-modal"
        );

    const projectModalClose =
        document.getElementById(
            "projectModalClose"
        );

    const projectModalBody =
        document.getElementById(
            "projectModalBody"
        );

    const openProjectBtns =
        document.querySelectorAll(
            ".js-open-project-modal"
        );


    /* =========================================================
       OPEN PROJECT MODAL
    ========================================================= */

    function openProjectModal(projectId) {

        const data =
            projectData[projectId];


        if (!data) {

            console.error(
                "Project not found:",
                projectId
            );

            return;

        }


        if (
            !projectModalBackdrop ||
            !projectModalBody
        ) {

            console.error(
                "Project modal HTML not found."
            );

            return;

        }


        const highlightsHTML =
            data.highlights
                .map(function (item) {

                    return `
                        <li>
                            ${item}
                        </li>
                    `;

                })
                .join("");


        projectModalBody.innerHTML = `

            <div class="project-modal-layout">

                <!-- IMAGE -->

                <div class="project-modal-image-wrapper">

    ${
        data.video
        ? `
            <video
                class="project-modal-video"
                controls
                autoplay
                muted
                playsinline
                preload="metadata"
            >
                <source
                    src="${data.video}"
                    type="video/mp4"
                >
                Your browser does not support the video tag.
            </video>
        `
        : `
            <img
                src="${data.img}"
                alt="${data.name}"
                class="project-modal-image"
                loading="lazy"
            >
        `
    }

</div>

                <!-- CONTENT -->

                <div class="project-modal-content">

                    <span class="project-modal-eyebrow">
                        Project Highlight
                    </span>


                    <h3
                        class="project-modal-title"
                        id="projectModalTitle"
                    >
                        ${data.name}
                    </h3>


                    <p class="project-modal-location">
                        <span aria-hidden="true">📍</span>
                        ${data.location}
                    </p>


                    <p class="project-modal-description">
                        ${data.desc}
                    </p>


                    <!-- META -->

                    <div class="project-modal-meta">

                        <div class="project-modal-meta-row">

                            <span class="project-modal-meta-label">
                                Plot Sizes
                            </span>

                            <span class="project-modal-meta-value">
                                ${data.size}
                            </span>

                        </div>


                        <div class="project-modal-meta-row">

                            <span class="project-modal-meta-label">
                                Status
                            </span>

                            <span class="project-modal-meta-value">
                                ${data.status}
                            </span>

                        </div>


                        <div class="project-modal-meta-row">

                            <span class="project-modal-meta-label">
                                Starting Price
                            </span>

                            <span class="project-modal-price">
                                ${data.price}
                            </span>

                        </div>

                    </div>


                    <!-- HIGHLIGHTS -->

                    <div class="project-modal-highlights">

                        <h4>
                            Project Highlights
                        </h4>

                        <ul>
                            ${highlightsHTML}
                        </ul>

                    </div>


                    <!-- CTA -->

                    <button
                        type="button"
                        class="btn-primary btn-block project-modal-cta js-project-site-visit"
                        data-project-name="${data.name}"
                    >
                        Book Site Visit
                    </button>

                </div>

            </div>

        `;


        projectModalBackdrop.classList.add(
            "active"
        );

        projectModalBackdrop.setAttribute(
            "aria-hidden",
            "false"
        );

        document.body.style.overflow =
            "hidden";


        if (projectModalClose) {

            setTimeout(function () {

                projectModalClose.focus();

            }, 50);

        }

    }

/* =========================================================
   BOOK SITE VISIT → WHATSAPP
========================================================= */

document.addEventListener("click", function (event) {

    const visitButton = event.target.closest(".js-project-site-visit");

    if (!visitButton) return;

    const projectName =
        visitButton.getAttribute("data-project-name") || "";

    /* Close project modal */
    closeProjectModal();

    /* WhatsApp Number */
    const whatsappNumber = "918825869531";

    /* WhatsApp Message */
    const message =
`Hello PCube Properties,

I am interested in booking a site visit.

Project: ${projectName}

Please share the available site visit dates and timings.

Thank you.`;

    /* WhatsApp URL */
    const whatsappURL =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(message);

    /* Open WhatsApp */
    window.open(whatsappURL, "_blank");

});
    /* =========================================================
       CLOSE PROJECT MODAL
    ========================================================= */

    function closeProjectModal() {

        if (!projectModalBackdrop) return;


        projectModalBackdrop.classList.remove(
            "active"
        );


        projectModalBackdrop.setAttribute(
            "aria-hidden",
            "true"
        );


        document.body.style.overflow = "";


        if (projectModal) {

            projectModal.scrollTop = 0;

        }

    }


    /* =========================================================
       PROJECT BUTTON CLICK
    ========================================================= */

    openProjectBtns.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function (event) {

                    event.preventDefault();

                    const projectId =
                        this.getAttribute(
                            "data-project"
                        );

                    openProjectModal(
                        projectId
                    );

                }
            );

        }
    );


    /* =========================================================
       CLOSE BUTTON
    ========================================================= */

    if (projectModalClose) {

        projectModalClose.addEventListener(
            "click",
            function (event) {

                event.preventDefault();

                closeProjectModal();

            }
        );

    }


    /* =========================================================
       CLICK BACKDROP
    ========================================================= */

    if (projectModalBackdrop) {

        projectModalBackdrop.addEventListener(
            "click",
            function (event) {

                if (
                    event.target ===
                    projectModalBackdrop
                ) {

                    closeProjectModal();

                }

            }
        );

    }


    /* =========================================================
       ESCAPE
    ========================================================= */

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape" &&
                projectModalBackdrop &&
                projectModalBackdrop.classList.contains(
                    "active"
                )
            ) {

                closeProjectModal();

            }

        }
    );


    /* =========================================================
       BOOK SITE VISIT
    ========================================================= */

    document.addEventListener(
        "click",
        function (event) {

            const visitButton =
                event.target.closest(
                    ".js-project-site-visit"
                );


            if (!visitButton) return;


            const projectName =
                visitButton.getAttribute(
                    "data-project-name"
                );


            /* Close Project Modal */

            closeProjectModal();


            /* Find Site Visit Modal */

            const visitModalBackdrop =
                document.getElementById(
                    "visitModalBackdrop"
                );


            if (visitModalBackdrop) {

                visitModalBackdrop.classList.add(
                    "active"
                );

                visitModalBackdrop.setAttribute(
                    "aria-hidden",
                    "false"
                );

                document.body.style.overflow =
                    "hidden";

            }


            /* Set Project */

            const projectField =
                document.querySelector(
                    "#visit-project, select[name='project'], input[name='project']"
                );


            if (projectField) {

                projectField.value =
                    projectName;

                projectField.dispatchEvent(
                    new Event(
                        "change",
                        {
                            bubbles: true
                        }
                    )
                );

            }

        }
    );


    /* =========================================================
       5. SITE VISIT MODAL
    ========================================================= */

    const visitModalBackdrop =
        document.getElementById(
            "visitModalBackdrop"
        );

    const visitModalClose =
        document.getElementById(
            "visitModalClose"
        );

    const openVisitBtns =
        document.querySelectorAll(
            ".js-open-visit-modal"
        );


    function openVisitModal() {

        if (!visitModalBackdrop) return;


        visitModalBackdrop.classList.add(
            "active"
        );


        visitModalBackdrop.setAttribute(
            "aria-hidden",
            "false"
        );


        document.body.style.overflow =
            "hidden";

    }


    function closeVisitModal() {

        if (!visitModalBackdrop) return;


        visitModalBackdrop.classList.remove(
            "active"
        );


        visitModalBackdrop.setAttribute(
            "aria-hidden",
            "true"
        );


        document.body.style.overflow =
            "";

    }


    openVisitBtns.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function (event) {

                    event.preventDefault();

                    openVisitModal();

                }
            );

        }
    );


    if (visitModalClose) {

        visitModalClose.addEventListener(
            "click",
            closeVisitModal
        );

    }


    if (visitModalBackdrop) {

        visitModalBackdrop.addEventListener(
            "click",
            function (event) {

                if (
                    event.target ===
                    visitModalBackdrop
                ) {

                    closeVisitModal();

                }

            }
        );

    }



    /* =========================================================
       7. LEAD FORM
    ========================================================= */

    const leadForms =
        document.querySelectorAll(
            ".js-lead-form"
        );

    const toast =
        document.getElementById(
            "toastNotification"
        );


    function showToast() {

        if (!toast) return;


        toast.classList.add(
            "active"
        );


        setTimeout(
            function () {

                toast.classList.remove(
                    "active"
                );

            },
            4500
        );

    }


    leadForms.forEach(
        function (form) {

            form.addEventListener(
                "submit",
                function (event) {

                    event.preventDefault();


                    if (visitModalBackdrop) {

                        visitModalBackdrop.classList.remove(
                            "active"
                        );

                    }


                    if (projectModalBackdrop) {

                        projectModalBackdrop.classList.remove(
                            "active"
                        );

                    }


                    document.body.style.overflow =
                        "";


                    showToast();


                    form.reset();

                }
            );

        }
    );


    /* =========================================================
       8. SECTION REVEAL
    ========================================================= */

    const revealElements =
        document.querySelectorAll(
            ".about-visual, .about-content, .why-pcube"
        );


    if (revealElements.length > 0) {

        const revealObserver =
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

                                revealObserver.unobserve(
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


        revealElements.forEach(
            function (element) {

                revealObserver.observe(
                    element
                );

            }
        );

    }


});