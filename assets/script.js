const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const languageSwitch = document.getElementById("languageSwitch");
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", function () {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  mainNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

let currentLanguage = "en";
function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-en][data-ar]").forEach(function (element) {
    element.innerHTML = element.getAttribute("data-" + language);
  });
  if (languageSwitch) languageSwitch.textContent = language === "en" ? "عربي" : "English";
}
if (languageSwitch) {
  languageSwitch.addEventListener("click", function () {
    setLanguage(currentLanguage === "en" ? "ar" : "en");
  });
}
