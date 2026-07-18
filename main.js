(() => {
  const menu = document.querySelector(".nav-menu");
  if (!menu) return;

  const setOpen = (open) => {
    menu.open = open;
  };

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
})();
