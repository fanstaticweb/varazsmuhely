/**
 * Varázsműhely Landing Page Controller
 * Lightweight Vanilla JS for navigation and interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- DOM Elements ---
  const header = document.querySelector('.header');
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const mobileMenuCta = document.querySelector('.mobile-menu-cta .btn');
  const currentYearSpan = document.getElementById('current-year');

  // --- Dynamic Year ---
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  // --- Hamburger & Mobile Menu Logic ---
  let isMenuOpen = false;

  const toggleMenu = () => {
    isMenuOpen = !isMenuOpen;
    
    // Toggle active classes
    hamburger.classList.toggle('is-active', isMenuOpen);
    mobileMenu.classList.toggle('is-active', isMenuOpen);
    document.body.classList.toggle('menu-open', isMenuOpen);

    // Accessibility attributes
    hamburger.setAttribute('aria-expanded', isMenuOpen.toString());
    mobileMenu.setAttribute('aria-hidden', (!isMenuOpen).toString());
  };

  const closeMenu = () => {
    isMenuOpen = false;
    hamburger.classList.remove('is-active');
    mobileMenu.classList.remove('is-active');
    document.body.classList.remove('menu-open');
    
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
  };

  // Toggle on hamburger click
  if (hamburger) {
    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu();
    });
  }

  // Close when clicking mobile nav links
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close when clicking the CTA inside the mobile menu
  if (mobileMenuCta) {
    mobileMenuCta.addEventListener('click', closeMenu);
  }

  // Close on Escape key press (Accessibility)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isMenuOpen) {
      closeMenu();
    }
  });

  // Prevent closing when clicking inside the mobile menu list
  if (mobileMenu) {
    mobileMenu.addEventListener('click', (e) => {
      // If clicking directly on the overlay background (not on links/buttons), optionally close it
      if (e.target === mobileMenu) {
        closeMenu();
      }
    });
  }

  // --- Sticky Header Scroll Styling ---
  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  // Trigger on load in case page is already scrolled
  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });
});
