const archiveButtons = document.querySelectorAll(".archive-open");

archiveButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const fileId = button.dataset.file;
    const window = document.getElementById(fileId);

    if (window) {
      window.showModal();
    }
  });
});

document.querySelectorAll(".archive-window").forEach((window) => {
  const closeButton = window.querySelector(".window-close");

  closeButton.addEventListener("click", () => {
    window.close();
  });

  // Close when clicking outside the window
  window.addEventListener("click", (event) => {
    if (event.target === window) {
      const rect = window.getBoundingClientRect();

      const outside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;

      if (outside) {
        window.close();
      }
    }
  });
});
