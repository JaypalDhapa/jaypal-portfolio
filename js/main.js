document.addEventListener("DOMContentLoaded", async () => {
    await loadSharedComponent("#navbar-placeholder", "components/navbar.html");
    highlightActiveNav();
  });
  
  async function loadSharedComponent(selector, filePath) {
    const container = document.querySelector(selector);
    if (!container) return;
  
    try {
      const response = await fetch(filePath);
      if (!response.ok) throw new Error(`Failed to load ${filePath}`);
      container.innerHTML = await response.text();
    } catch (error) {
      console.error("Component load error:", error);
    }
  }
  
  function highlightActiveNav() {
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll("[data-nav-link]").forEach((link) => {
      if (link.getAttribute("data-nav-link") === currentPage) {
        link.classList.add("active");
      }
    });
  }
  
  // Event delegation: works reliably even after async navbar injection
  document.addEventListener("click", (e) => {
    const menuBtn = e.target.closest("#mobile-menu-btn");
    if (!menuBtn) return;
  
    const mobileMenu = document.getElementById("mobile-menu");
    const iconOpen = document.getElementById("menu-icon-open");
    const iconClose = document.getElementById("menu-icon-close");
  
    if (!mobileMenu) return;
  
    const isCurrentlyHidden = mobileMenu.classList.contains("hidden");
    mobileMenu.classList.toggle("hidden", !isCurrentlyHidden);
    if (iconOpen) iconOpen.classList.toggle("hidden", isCurrentlyHidden);
    if (iconClose) iconClose.classList.toggle("hidden", !isCurrentlyHidden);
    menuBtn.setAttribute("aria-expanded", String(isCurrentlyHidden));
  });
  
  window.addEventListener("resize", () => {
    const mobileMenu = document.getElementById("mobile-menu");
    const iconOpen = document.getElementById("menu-icon-open");
    const iconClose = document.getElementById("menu-icon-close");
    const menuBtn = document.getElementById("mobile-menu-btn");
  
    if (window.innerWidth >= 768 && mobileMenu && !mobileMenu.classList.contains("hidden")) {
      mobileMenu.classList.add("hidden");
      if (iconOpen) iconOpen.classList.remove("hidden");
      if (iconClose) iconClose.classList.add("hidden");
      if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    }
  });