const menuToggle = document.querySelector(".menu-toggle");
const navList = document.querySelector(".nav-list");

menuToggle.addEventListener("click", function () {
    const isOpen = navList.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
});