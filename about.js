(() => {
  const reading = document.querySelector("#about-reading");

  const toggle = document.querySelector("#about-read-toggle");

  if (!reading || !toggle) return;

  const mobile = window.matchMedia("(max-width: 700px)");

  let expanded = false;

  function updateReading() {
    const collapsed = mobile.matches && !expanded;

    reading.classList.toggle("is-collapsed", collapsed);

    toggle.hidden = !mobile.matches;

    toggle.textContent = expanded ? "Show less ↑" : "Continue reading ↓";

    toggle.setAttribute("aria-expanded", String(!collapsed));
  }

  toggle.addEventListener("click", () => {
    expanded = !expanded;

    updateReading();

    if (!expanded) {
      reading.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });

  mobile.addEventListener("change", updateReading);

  updateReading();
})();
