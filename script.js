const menu = document.querySelector(".links_header");
const btnMenu = document.querySelector(".fa-bars");
const fa_xmark = document.querySelector(".fa-xmark");

btnMenu.addEventListener("click", () => {
  menu.classList.toggle("active");
  btnMenu.classList.toggle("active");
  fa_xmark.classList.toggle("active");
});

fa_xmark.addEventListener("click", () => {
  menu.classList.toggle("active");
  fa_xmark.classList.toggle("active");
  btnMenu.classList.toggle("active");
});
