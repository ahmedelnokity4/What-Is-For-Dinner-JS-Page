function toggleMenu() {
  var menu = document.getElementById("mobile-menu");
  var icon = document.getElementById("menu-icon");

  if (menu.classList.contains("d-none")) {
    menu.classList.remove("d-none");
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-xmark");
  } else {
    menu.classList.add("d-none");
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
  }
}
