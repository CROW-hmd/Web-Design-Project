const themeToggle = document.getElementById("themeToggle");
const htmlEl = document.documentElement;

const savedTheme = localStorage.getItem("revive-theme") || "dark";
htmlEl.setAttribute("data-theme", savedTheme);
updateThemeButton(savedTheme);

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const nextTheme = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
        htmlEl.setAttribute("data-theme", nextTheme);
        localStorage.setItem("revive-theme", nextTheme);
        updateThemeButton(nextTheme);
    });
}

function updateThemeButton(theme) {
    if (!themeToggle) return;
    themeToggle.textContent = theme === "dark" ? "الوضع الفاتح" : "الوضع الداكن";
}

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
}

const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-tab");

        tabButtons.forEach((b) => b.classList.remove("active"));
        tabPanels.forEach((p) => p.classList.remove("active"));

        btn.classList.add("active");
        const targetPanel = document.getElementById(`tab-${target}`);
        if (targetPanel) targetPanel.classList.add("active");
    });
});

const accordionTriggers = document.querySelectorAll(".accordion-trigger");

accordionTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
        const item = trigger.parentElement;
        item.classList.toggle("open");
    });
});

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            } else {
                entry.target.classList.remove("visible");
            }
        });
    },
    { threshold: 0.12 }
);

revealElements.forEach((el) => observer.observe(el));

const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!fullName || !email || !subject || !message) {
            formFeedback.textContent = "يرجى ملء جميع الحقول المطلوبة.";
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            formFeedback.textContent = "يرجى إدخال بريد إلكتروني صحيح.";
            return;
        }

        formFeedback.textContent = `شكراً لك يا ${fullName}! تم استلام رسالتك بنجاح.`;
        contactForm.reset();
    });
}