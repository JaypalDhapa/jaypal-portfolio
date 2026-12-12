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

function setMenu(open) {
  const drawer = document.getElementById("mobile-drawer");
  const overlay = document.getElementById("mobile-overlay");
  const menuBtn = document.getElementById("mobile-menu-btn");
  if (!drawer || !overlay) return;

  drawer.classList.toggle("open", open);
  overlay.classList.toggle("open", open);
  drawer.setAttribute("aria-hidden", String(!open));
  document.body.classList.toggle("menu-open", open);
  if (menuBtn) menuBtn.setAttribute("aria-expanded", String(open));
}

// Event delegation: works even though the navbar is injected asynchronously
document.addEventListener("click", (e) => {
  if (e.target.closest("#mobile-menu-btn")) return setMenu(true);
  if (e.target.closest("#mobile-menu-close")) return setMenu(false);
  if (e.target.closest("#mobile-overlay")) return setMenu(false);
  if (e.target.closest("#mobile-drawer a")) return setMenu(false);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 768) setMenu(false);
});



// project 

document.addEventListener("DOMContentLoaded", async () => {
  await loadSharedComponent("#navbar-placeholder", "components/navbar.html");
  highlightActiveNav();
  initProjectCarousels();
});


/**
 * Initializes multi-image project thumbnail sliders (supports unlimited images + swipe + arrows)
 */
function initProjectCarousels() {
  const carousels = document.querySelectorAll("[data-carousel]");

  carousels.forEach((carousel) => {
    const track = carousel.querySelector(".project-slides");
    const slides = track ? Array.from(track.children) : [];
    const prevBtn = carousel.querySelector("[data-carousel-prev]");
    const nextBtn = carousel.querySelector("[data-carousel-next]");
    const currentEl = carousel.querySelector("[data-carousel-current]");
    const totalEl = carousel.querySelector("[data-carousel-total]");
    const dotsContainer = carousel.querySelector("[data-carousel-dots]");

    if (!track || slides.length === 0) return;

    let currentIndex = 0;
    const total = slides.length;
    if (totalEl) totalEl.textContent = String(total);

    // Build dot buttons dynamically for however many <img> tags exist
    const dots = [];
    if (dotsContainer) {
      dotsContainer.innerHTML = "";
      slides.forEach((_, idx) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.setAttribute("aria-label", `Go to screenshot ${idx + 1}`);
        dot.className =
          "h-2 rounded-full transition-all cursor-pointer " +
          (idx === 0 ? "w-6 bg-[#C47E6A]" : "w-2 bg-[#D6CFC7] hover:bg-[#C47E6A]/60");
        dot.addEventListener("click", () => goToSlide(idx));
        dotsContainer.appendChild(dot);
        dots.push(dot);
      });
    }

    function goToSlide(index) {
      currentIndex = (index + total) % total;
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      if (currentEl) currentEl.textContent = String(currentIndex + 1);

      dots.forEach((dot, idx) => {
        if (idx === currentIndex) {
          dot.className = "h-2 w-6 rounded-full bg-[#C47E6A] transition-all cursor-pointer";
        } else {
          dot.className = "h-2 w-2 rounded-full bg-[#D6CFC7] hover:bg-[#C47E6A]/60 transition-all cursor-pointer";
        }
      });
    }

    if (prevBtn) prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));

    // Touch swipe support for mobile users
    let touchStartX = 0;
    track.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener("touchend", (e) => {
      const diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 40) {
        goToSlide(diff > 0 ? currentIndex + 1 : currentIndex - 1);
      }
    }, { passive: true });
  });
}



// faq
document.addEventListener("DOMContentLoaded", async () => {
  await loadSharedComponent("#navbar-placeholder", "components/navbar.html");
  highlightActiveNav();
  initProjectCarousels();
  initFaqAccordion();
});


/**
 * Initializes interactive FAQ accordion behavior
 */
function initFaqAccordion() {
  const accordion = document.querySelector("[data-faq-accordion]");
  if (!accordion) return;

  const items = accordion.querySelectorAll(".faq-item");

  items.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    const panel = item.querySelector(".faq-panel");
    const icon = item.querySelector(".faq-icon");

    if (!trigger || !panel) return;

    trigger.addEventListener("click", () => {
      const isExpanded = trigger.getAttribute("aria-expanded") === "true";

      // Close all other FAQ items for a clean single-open view
      items.forEach((otherItem) => {
        const otherTrigger = otherItem.querySelector(".faq-trigger");
        const otherPanel = otherItem.querySelector(".faq-panel");
        const otherIcon = otherItem.querySelector(".faq-icon");

        if (otherTrigger && otherPanel) {
          otherTrigger.setAttribute("aria-expanded", "false");
          otherPanel.classList.add("hidden");
        }
        if (otherIcon) {
          otherIcon.classList.remove("bg-[#C47E6A]", "text-white", "rotate-45");
          otherIcon.classList.add("bg-[#F3EFEA]", "text-[#1C1917]");
        }
      });

      // Toggle clicked item if it was previously closed
      if (!isExpanded) {
        trigger.setAttribute("aria-expanded", "true");
        panel.classList.remove("hidden");
        if (icon) {
          icon.classList.remove("bg-[#F3EFEA]", "text-[#1C1917]");
          icon.classList.add("bg-[#C47E6A]", "text-white", "rotate-45");
        }
      }
    });
  });
}


document.addEventListener("DOMContentLoaded", async () => {
  await loadSharedComponent("#navbar-placeholder", "components/navbar.html");
  highlightActiveNav();
  initProjectCarousels();
  initFaqAccordion();
  initMeetingScheduler();
});


/**
 * Handles quick meeting booking via pre-filled WhatsApp or Email
 */
function initMeetingScheduler() {
  const form = document.getElementById("quick-meeting-form");
  if (!form) return;

  // Replace with your real WhatsApp number (country code + number, no + or spaces) and business email
  const WHATSAPP_NUMBER = "910000000000";
  const BUSINESS_EMAIL = "hello@jaypaldhapa.me";

  function buildMeetingMessage() {
    const name = document.getElementById("meeting-name")?.value.trim() || "Client";
    const region = document.getElementById("meeting-region")?.value || "";
    const platform = document.getElementById("meeting-platform")?.value || "";
    const slot = document.getElementById("meeting-slot")?.value || "";
    const topic = document.getElementById("meeting-topic")?.value.trim() || "New Website Project";

    return (
      `Hi Jaypal, I'd like to book a 20-minute discovery call.\n\n` +
      `• Name: ${name}\n` +
      `• Region / Timezone: ${region}\n` +
      `• Preferred Platform: ${platform}\n` +
      `• Preferred Time: ${slot}\n` +
      `• Project Topic: ${topic}`
    );
  }

  // WhatsApp submit
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const message = encodeURIComponent(buildMeetingMessage());
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank", "noopener,noreferrer");
  });

  // Email button click
  const emailBtn = form.querySelector('[data-booking-channel="email"]');
  if (emailBtn) {
    emailBtn.addEventListener("click", () => {
      if (!form.reportValidity()) return;
      const subject = encodeURIComponent("Discovery Call Request — Website Project");
      const body = encodeURIComponent(buildMeetingMessage());
      window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
    });
  }
}


document.addEventListener("DOMContentLoaded", async () => {
  await Promise.all([
    loadSharedComponent("#navbar-placeholder", "components/navbar.html"),
    loadSharedComponent("#footer-placeholder", "components/footer.html"),
  ]);

  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  highlightActiveNav();
  initProjectCarousels();
  initFaqAccordion();
  initMeetingScheduler();
});



/**
 * Floating WhatsApp toggle button & outside-click close (works across all pages)
 */
document.addEventListener("click", (e) => {
  const toggleBtn = e.target.closest("#whatsapp-toggle-btn");
  const closeBtn = e.target.closest("#whatsapp-close-btn");
  const widget = document.getElementById("whatsapp-float-widget");
  const chatBox = document.getElementById("whatsapp-chat-box");

  if (!chatBox || !widget) return;

  if (toggleBtn) {
    const isHidden = chatBox.classList.contains("hidden");
    chatBox.classList.toggle("hidden", !isHidden);
    toggleBtn.setAttribute("aria-expanded", String(isHidden));
    return;
  }

  if (closeBtn) {
    chatBox.classList.add("hidden");
    const btn = document.getElementById("whatsapp-toggle-btn");
    if (btn) btn.setAttribute("aria-expanded", "false");
    return;
  }

  // Close popover when clicking anywhere outside the widget
  if (!widget.contains(e.target) && !chatBox.classList.contains("hidden")) {
    chatBox.classList.add("hidden");
    const btn = document.getElementById("whatsapp-toggle-btn");
    if (btn) btn.setAttribute("aria-expanded", "false");
  }
});