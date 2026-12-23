const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".site-nav a");
const revealElements = document.querySelectorAll(".reveal");
const copyEmailButton = document.querySelector(".copy-email");

menuButton.addEventListener("click", () => {
    const isOpen = menuButton.classList.toggle("open");
    navigation.classList.toggle("open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
});

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        menuButton.classList.remove("open");
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
    });
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

revealElements.forEach((element) => observer.observe(element));

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
    });
}, { rootMargin: "-40% 0px -55%", threshold: 0 });

document.querySelectorAll("main section[id]").forEach((section) => {
    sectionObserver.observe(section);
});

copyEmailButton.addEventListener("click", () => {
    copyEmailButton.innerHTML = "Email placeholder — add yours <span aria-hidden=\"true\">↗</span>";
});

document.getElementById("year").textContent = new Date().getFullYear();
