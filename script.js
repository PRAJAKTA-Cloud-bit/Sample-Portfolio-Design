
document.addEventListener("DOMContentLoaded", () => {
    const $ = (selector, parent = document) =>
        parent.querySelector(selector);

    const $$ = (selector, parent = document) =>
        [...parent.querySelectorAll(selector)];

    // 1. MOBILE MENU
    const mobileMenu = $("#mobileMenu");
    const dropdown = $("#menuDropdown");

    if (mobileMenu && dropdown) {
        mobileMenu.addEventListener("click", () => {
            const open = dropdown.classList.toggle("mobile-open");

            mobileMenu.textContent = open ? "✕" : "☰";
            mobileMenu.setAttribute("aria-expanded", String(open));

            if (!open) dropdown.open = false;
            else dropdown.open = true;
        });

        $$(".dropdown-panel a").forEach(link => {
            link.addEventListener("click", () => {
                dropdown.open = false;
                dropdown.classList.remove("mobile-open");
                mobileMenu.textContent = "☰";
                mobileMenu.setAttribute("aria-expanded", "false");
            });
        });

        document.addEventListener("click", event => {
            if (
                !dropdown.contains(event.target) &&
                !mobileMenu.contains(event.target)
            ) {
                dropdown.open = false;
                dropdown.classList.remove("mobile-open");
                mobileMenu.textContent = "☰";
                mobileMenu.setAttribute("aria-expanded", "false");
            }
        });
    }

    // 2. SMOOTH NAVIGATION
    $$('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
            const id = link.getAttribute("href");
            const target = $(id);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? "auto" : "smooth",
                block: "start"
            });
        });
    });

    // 3. REVEAL ANIMATION ON SCROLL
    const revealItems = $$(".reveal");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.08,
            rootMargin: "0px 0px -18px 0px"
        });

        revealItems.forEach((item, index) => {
            item.style.transitionDelay = `${(index % 3) * 70}ms`;
            revealObserver.observe(item);
        });
    } else {
        revealItems.forEach(item => item.classList.add("visible"));
    }

    // 4. ACTIVE NAVIGATION LINK
    const navLinks = $$(".desktop-nav a");

    const navSections = navLinks
        .map(link => $(link.getAttribute("href")))
        .filter(Boolean);

    if ("IntersectionObserver" in window) {
        const navObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                navLinks.forEach(link => {
                    const active =
                        link.getAttribute("href") === "#" + entry.target.id;

                    link.classList.toggle("active", active);

                    if (active) {
                        link.setAttribute("aria-current", "location");
                    } else {
                        link.removeAttribute("aria-current");
                    }
                });
            });
        }, {
            rootMargin: "-25% 0px -65% 0px"
        });

        navSections.forEach(section => navObserver.observe(section));
    }

    // 5. PROJECT CATEGORY FILTERS
    const filterButtons = $$(".filter-btn");
    const projectCards = $$(".project-card");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            const category = button.dataset.filter;

            filterButtons.forEach(item => {
                const active = item === button;

                item.classList.toggle("active", active);
                item.setAttribute("aria-pressed", String(active));
            });

            projectCards.forEach(card => {
                const matches =
                    category === "all" ||
                    card.dataset.category === category;

                card.classList.toggle("filtered-out", !matches);

                if (matches && !window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches) {
                    card.animate(
                        [
                            { opacity: 0, transform: "translateY(10px)" },
                            { opacity: 1, transform: "translateY(0)" }
                        ],
                        { duration: 280, easing: "ease-out" }
                    );
                }
            });
        });
    });

    // 6. EDUCATION ACCORDION
    const educationCards = $$(".accordion-card");

    educationCards.forEach(card => {
        card.addEventListener("toggle", () => {
            if (!card.open) return;

            educationCards.forEach(other => {
                if (other !== card) other.open = false;
            });
        });
    });

    // 7. ANIMATED JOURNEY MAP
    const milestones = [
        {
            number: "01",
            label: "THE BEGINNING",
            title: "Curiosity creates the first question.",
            text: "Every meaningful journey begins with an interest, a question and the willingness to explore what might be possible."
        },
        {
            number: "02",
            label: "LEARNING & PERSPECTIVE",
            title: "Build understanding before building solutions.",
            text: "Learning from people, experiences and new ideas can help turn uncertainty into a clearer direction."
        },
        {
            number: "03",
            label: "IDEAS INTO ACTION",
            title: "Give good ideas a practical next step.",
            text: "Thoughtful planning, collaboration and consistent execution can help move a concept towards a useful outcome."
        },
        {
            number: "04",
            label: "WHAT COMES NEXT",
            title: "Keep exploring new possibilities.",
            text: "The next chapter is an opportunity to build relationships, learn continuously and work on meaningful challenges."
        }
    ];

    let currentMilestone = 0;

    const journeyNodes = $$(".journey-node");
    const journeyNumber = $("#journeyNumber");
    const journeyLabel = $("#journeyLabel");
    const journeyTitle = $("#journeyTitle");
    const journeyText = $("#journeyText");

    function showMilestone(index) {
        currentMilestone =
            (index + milestones.length) % milestones.length;

        const milestone = milestones[currentMilestone];

        if (journeyNumber) {
            journeyNumber.textContent = milestone.number;
        }

        if (journeyLabel) {
            journeyLabel.textContent = milestone.label;
        }

        if (journeyTitle) {
            journeyTitle.textContent = milestone.title;
        }

        if (journeyText) {
            journeyText.textContent = milestone.text;
        }

        journeyNodes.forEach((node, i) => {
            const active = i === currentMilestone;

            node.classList.toggle("active", active);
            node.setAttribute("aria-pressed", String(active));
        });
    }

    journeyNodes.forEach(node => {
        node.addEventListener("click", () => {
            showMilestone(Number(node.dataset.journey));
        });
    });

    $("#journeyPrev")?.addEventListener("click", () => {
        showMilestone(currentMilestone - 1);
    });

    $("#journeyNext")?.addEventListener("click", () => {
        showMilestone(currentMilestone + 1);
    });

    showMilestone(0);

    // 8. COPY EMAIL BUTTON
    const copyButton = $("#copyEmail");
    const copyStatus = $("#copyStatus");
    const emailElement = $("#emailText");

    async function copyEmail() {
        const email = emailElement?.textContent.trim();

        if (!email) return;

        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(email);
            } else {
                const temporary = document.createElement("textarea");

                temporary.value = email;
                temporary.style.position = "fixed";
                temporary.style.opacity = "0";

                document.body.appendChild(temporary);
                temporary.select();

                const copied = document.execCommand("copy");
                temporary.remove();

                if (!copied) throw new Error("Copy unavailable");
            }

            if (copyStatus) {
                copyStatus.textContent = "Email address copied: " + email;
            }

            if (copyButton) {
                copyButton.textContent = "Copied ✓";

                window.setTimeout(() => {
                    copyButton.textContent = "Copy";
                }, 1800);
            }
        } catch (error) {
            if (copyStatus) {
                copyStatus.textContent =
                    "Please select and copy the email address manually.";
            }
        }
    }

    copyButton?.addEventListener("click", copyEmail);

    // 9. CONTACT FORM: PREPARE EMAIL
    const contactForm = $("#contactForm");
    const formStatus = $("#formStatus");

    contactForm?.addEventListener("submit", event => {
        event.preventDefault();

        if (!contactForm.reportValidity()) return;

        const name = $("#name").value.trim();
        const senderEmail = $("#email").value.trim();
        const topic = $("#topic").value;
        const message = $("#message").value.trim();

        // Replace this sample address with the real recipient email.
        const recipient = emailElement?.textContent.trim();

        if (!recipient || recipient === "siddharth@example.com") {
            if (formStatus) {
                formStatus.textContent =
                    "Demo email: replace siddharth@example.com with the correct email before using this form.";
            }

            return;
        }

        const subject = encodeURIComponent(topic + " — " + name);

        const body = encodeURIComponent(
            "Name: " + name + "\n" +
            "Reply email: " + senderEmail + "\n" +
            "Topic: " + topic + "\n\n" +
            "Message:\n" + message
        );

        if (formStatus) {
            formStatus.textContent =
                "Opening your email application. Review and send the message there.";
        }

        window.location.href =
            "mailto:" + recipient +
            "?subject=" + subject +
            "&body=" + body;
    });

    // 10. SUBTLE DESKTOP CURSOR EFFECT
    const cursorGlow = $("#cursorGlow");

    const canHover = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );

    if (cursorGlow && canHover.matches) {
        document.addEventListener("mousemove", event => {
            cursorGlow.style.left = event.clientX + "px";
            cursorGlow.style.top = event.clientY + "px";
            cursorGlow.classList.add("visible");
        });

        document.addEventListener("mouseleave", () => {
            cursorGlow.classList.remove("visible");
        });

        $$("a, button, summary, .dash-card, .project-card")
            .forEach(element => {
                element.addEventListener("mouseenter", () => {
                    cursorGlow.classList.add("hovering");
                });

                element.addEventListener("mouseleave", () => {
                    cursorGlow.classList.remove("hovering");
                });
            });
    }

    // 11. CURRENT YEAR
    const year = $("#year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }
});
