document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      const isHidden = mobileMenu.classList.contains("hidden");
      mobileMenu.classList.toggle("hidden", !isHidden);
      mobileMenu.classList.toggle("flex", isHidden);
      mobileMenuBtn.setAttribute("aria-expanded", String(isHidden));
      mobileMenuBtn.textContent = isHidden ? "Close" : "Menu";
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        mobileMenu.classList.remove("flex");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        mobileMenuBtn.textContent = "Menu";
      });
    });
  }

  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  if (sections.length && navLinks.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              const isMatch = link.getAttribute("href") === `#${activeId}`;
              link.classList.toggle("active-link", isMatch);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
  }

  const filterButtons = document.querySelectorAll(".filter-btn");
  const skillCards = document.querySelectorAll(".skill-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-filter");

      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      skillCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = selected === "all" || category === selected;
        card.classList.toggle("hidden", !shouldShow);
      });
    });
  });

  const certModal = document.getElementById("cert-modal");
  const openCertButtons = [
    document.getElementById("open-cert-hero"),
    document.getElementById("open-cert-card"),
  ].filter(Boolean);
  const closeCertBtn = document.getElementById("close-cert-modal");
  const certImage = document.getElementById("cert-image");
  const certFallback = document.getElementById("cert-fallback");

  if (certImage && certFallback) {
    const showCertFallback = () => {
      certImage.classList.add("hidden");
      certFallback.classList.remove("hidden");
    };

    certImage.addEventListener("error", showCertFallback);

    if (certImage.complete && certImage.naturalWidth === 0) {
      showCertFallback();
    }
  }

  const openModal = () => {
    if (!certModal) return;
    certModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    if (!certModal) return;
    certModal.classList.add("hidden");
    document.body.style.overflow = "";
  };

  openCertButtons.forEach((btn) => btn.addEventListener("click", openModal));

  if (closeCertBtn) {
    closeCertBtn.addEventListener("click", closeModal);
  }

  if (certModal) {
    certModal.addEventListener("click", (e) => {
      if (e.target === certModal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && certModal && !certModal.classList.contains("hidden")) {
      closeModal();
    }
  });

  const copyButtons = document.querySelectorAll(".copy-btn");
  const toast = document.getElementById("toast");
  let toastTimeout;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove("show");
    }, 2200);
  };

  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      const label = btn.getAttribute("data-label") || "Text";
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
        const originalText = btn.textContent;
        btn.textContent = "Copied!";
        showToast(`${label} copied to clipboard`);
        setTimeout(() => {
          btn.textContent = originalText;
        }, 1800);
      } catch {
        const tempInput = document.createElement("textarea");
        tempInput.value = value;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);

        const originalText = btn.textContent;
        btn.textContent = "Copied!";
        showToast(`${label} copied to clipboard`);
        setTimeout(() => {
          btn.textContent = originalText;
        }, 1800);
      }
    });
  });

  const backToTopBtn = document.getElementById("back-to-top");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});