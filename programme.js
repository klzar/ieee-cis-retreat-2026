const days = Array.from(document.querySelectorAll("[data-day]"));
const dayLinks = Array.from(document.querySelectorAll(".day-nav [data-day-link]"));

function showDay(id) {
  days.forEach((day) => { day.hidden = day.dataset.day !== id; });
  dayLinks.forEach((link) => {
    if (link.dataset.dayLink === id) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}

function showLinkedDay() {
  const target = document.getElementById(location.hash.slice(1));
  const day = target?.closest("[data-day]");
  if (!day) return;
  showDay(day.dataset.day);
  target.scrollIntoView();
}

document.querySelectorAll("[data-day-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    showDay(link.dataset.dayLink);
    if (link.closest(".day-nav")) {
      event.preventDefault();
      history.replaceState(null, "", link.hash);
    }
  });
});
showDay(days[0].dataset.day);
showLinkedDay();
window.addEventListener("hashchange", showLinkedDay);
