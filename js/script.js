AOS.init({
    duration: 1000,
    once: true
});

const filterButtons = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        document.querySelector(".filter-btn.active").classList.remove("active");
        button.classList.add("active");

        const filter = button.getAttribute("data-filter");

        projects.forEach(project => {
            if (filter === "all" || project.dataset.category === filter) {
                project.classList.remove("hide");
            } else {
                project.classList.add("hide");
            }
        });
    });
});

window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    navbar.classList.toggle("scrolled", window.scrollY > 50);
});

window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 60) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});
