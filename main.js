(() => {
  const menu = document.querySelector(".nav-menu");
  if (!menu) return;

  const desktopMq = window.matchMedia("(min-width: 761px)");

  const syncDesktopOpen = () => {
    if (desktopMq.matches) {
      menu.open = true;
    }
  };

  const setOpen = (open) => {
    if (desktopMq.matches) {
      menu.open = true;
      return;
    }
    menu.open = open;
  };

  syncDesktopOpen();
  if (typeof desktopMq.addEventListener === "function") {
    desktopMq.addEventListener("change", syncDesktopOpen);
  } else if (typeof desktopMq.addListener === "function") {
    desktopMq.addListener(syncDesktopOpen);
  }

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
})();
