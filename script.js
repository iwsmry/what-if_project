const languageToggle = document.getElementById("languageToggle");

let currentLanguage = "en";

function changeLanguage() {
    currentLanguage = currentLanguage === "en" ? "ru" : "en";

    document.documentElement.lang = currentLanguage;
    document.querySelectorAll("[data-en]").forEach(element => {
        element.textContent = element.getAttribute("data-" + currentLanguage);
    });

    languageToggle.innerHTML = currentLanguage === "en"
        ? "EN / RU"
        : "RU / EN";
}

languageToggle.addEventListener("click", changeLanguage);