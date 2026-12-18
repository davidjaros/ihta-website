const menuButton = document.querySelector("#menu");
const navigation = document.querySelector("#nav");
const languageSelect = document.querySelector("#lang");

menuButton?.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

languageSelect?.addEventListener("change", (event) => {
  const language = event.target.value;
  document.documentElement.lang = language;

  document.querySelectorAll("[data-en][data-de][data-pl]").forEach((element) => {
    const translatedText = element.dataset[language];
    if (translatedText) {
      element.textContent = translatedText;
    }
  });
});

const year = document.querySelector("#year");
if (year) {
  year.textContent = String(new Date().getFullYear());
}
