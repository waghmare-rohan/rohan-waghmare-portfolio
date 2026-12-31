// 1. Mobile menu
var menuButton = document.getElementById("mobile-menu-toggle");
var menu = document.getElementById("route-nav");

function setMenu(open) {
  menu.classList.toggle("u-hidden", !open);
  menuButton.setAttribute("aria-expanded", open);
  menuButton.firstElementChild.textContent = open ? "close" : "menu";
}
menuButton.addEventListener("click", function () {
  setMenu(menu.classList.contains("u-hidden"));
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !menu.classList.contains("u-hidden")) {
    setMenu(false);
    menuButton.focus();
  }
});

// 2. Highlight the section on screen
var navLinks = document.querySelectorAll("[data-nav-station]");
function activate(id) {
  navLinks.forEach(function (link) {
    var on = link.dataset.navStation === id;
    link.classList.toggle("active", on);
    if (on) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}
navLinks.forEach(function (link) {
  link.addEventListener("click", function () { setMenu(false); });
});
var observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) activate(entry.target.id);
  });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section[id]").forEach(function (s) { observer.observe(s); });

// 3. Skill filter buttons: fade the lines that are not selected
var filterButtons = document.querySelectorAll("[data-line-filter]");
var metroLines = document.querySelectorAll("[data-metro-line]");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    var selected = button.getAttribute("data-line-filter");

    filterButtons.forEach(function (other) {
      other.setAttribute("aria-pressed", other === button);
    });
    metroLines.forEach(function (line) {
      var name = line.getAttribute("data-metro-line");
      line.classList.toggle("dim", selected !== "all" && selected !== name);
    });
  });
});

// 4. Show or hide project details
document.querySelectorAll("[data-project-toggle]").forEach(function (button) {
  button.addEventListener("click", function () {
    var details = document.getElementById(button.getAttribute("aria-controls"));
    details.hidden = !details.hidden;
    button.setAttribute("aria-expanded", !details.hidden);
    button.textContent = details.hidden ? "Project Details" : "Hide Details";
  });
});
