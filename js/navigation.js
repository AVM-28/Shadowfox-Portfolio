document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("mainNav");
  document.querySelectorAll(".site-nav .nav-link, .site-nav .btn").forEach(link => {
    link.addEventListener("click", () => {
      if (window.bootstrap && nav.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(nav).hide();
      }
    });
  });
});
