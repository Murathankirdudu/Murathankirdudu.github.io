console.log("Portfolyo sitem hazır!");
const menu = document.querySelector("header");

window.addEventListener("scroll", function () {
    menu.classList.toggle("scrolled", window.scrollY > 50);
});

let hakkimda = document.querySelector("#about");
let goruldu = false;

window.addEventListener("scroll", function () {
    if (hakkimda.getBoundingClientRect().top < window.innerHeight && goruldu === false) {
        console.log("Hakkımda bölümü ekranda!");
        goruldu = true;
    }
});



