// MENU MÓVIL
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// SCROLL ANIMATIONS
const elements = document.querySelectorAll(".fade-in");

const reveal = () => {
    elements.forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 100) {
            el.classList.add("visible");
        }
    });
};

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);

// CONTADORES
document.querySelectorAll(".number").forEach(counter => {
    const target = +counter.dataset.target;
    let count = 0;

    const update = () => {
        if (count < target) {
            count += Math.ceil(target / 80);
            counter.textContent = count;
            setTimeout(update, 30);
        } else {
            counter.textContent = target;
        }
    };
    update();
});

// BARRAS
document.querySelectorAll(".bar span").forEach(bar => {
    bar.style.width = bar.dataset.width;
});

// 🌙 MODO OSCURO / CLARO
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

// cargar preferencia
if (localStorage.getItem("theme") === "light") {
    body.classList.add("light");
    themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
    body.classList.toggle("light");

    if (body.classList.contains("light")) {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "☀️";
    } else {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "🌙";
    }
});
