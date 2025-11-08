const burger = document.getElementById("burger");
const menu = document.getElementById("unlist");

burger.addEventListener("click", () => {
  menu.classList.toggle("open-menu");
  const expanded = burger.getAttribute("aria-expanded") === "true";
  burger.setAttribute("aria-expanded", !expanded);
});

const links = document.querySelectorAll("#unlist a");

links.forEach(link => {
  link.addEventListener("click", () => {
    menu.classList.remove("open-menu");
    burger.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("click", (e) => {
  if (!menu.contains(e.target) && !burger.contains(e.target)) {
    menu.classList.remove("open-menu");
    burger.setAttribute("aria-expanded", "false");
  }
});


