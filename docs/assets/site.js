const root = document.documentElement;
const header = document.querySelector(".masthead");
const themeButton = header.querySelector(".theme-button");
const menuButton = header.querySelector(".menu-button");
const menu = header.querySelector("nav");
const compact = window.matchMedia("(max-width: 61.99rem)");
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

// A manual override lasts for the current page only.
function setTheme(dark) {
  root.dataset.theme = dark ? "dark" : "light";
  themeButton.setAttribute("aria-pressed", String(dark));
  themeButton.title = dark ? "Switch to light mode" : "Switch to dark mode";
}
setTheme(systemDark.matches);
systemDark.addEventListener("change", event => setTheme(event.matches));
themeButton.addEventListener("click", () => setTheme(root.dataset.theme !== "dark"));
themeButton.hidden = false;

function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
}
menuButton.hidden = false;
menuButton.addEventListener("click", () => {
  const opening = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(opening));
});
document.addEventListener("click", event => {
  if (!menuButton.contains(event.target)) closeMenu();
});
document.addEventListener("focusin", event => {
  if (!menu.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuButton.focus();
  }
});
compact.addEventListener("change", closeMenu);

// Only same-page links participate in section tracking.
const sections = Array.from(menu.querySelectorAll('a[href^="#"]'), link => ({
  link,
  target: document.getElementById(link.hash.slice(1))
})).filter(section => section.target);

function markSection() {
  const top = header.offsetHeight;
  const atBottom = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
  let active = sections[0];
  for (const section of sections) {
    if (section.target.getBoundingClientRect().top <= top + 50) active = section;
  }
  if (atBottom) {
    // Tall windows can show the last two sections at the same scroll position.
    const selected = sections.find(({ link }) => link.hash === location.hash);
    active = selected && selected.target.getBoundingClientRect().top >= top
      ? selected
      : sections[sections.length - 1];
  }
  for (const section of sections) {
    if (section === active) section.link.setAttribute("aria-current", "location");
    else section.link.removeAttribute("aria-current");
  }
}
window.addEventListener("scroll", markSection, { passive: true });
window.addEventListener("resize", markSection);
window.addEventListener("hashchange", markSection);
window.addEventListener("pageshow", markSection);
markSection();
