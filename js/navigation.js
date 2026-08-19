/**
 * DARSHAN MALHI - NAVIGATION & SCROLL ENGINE
 * Sticky Navbar, Scroll Spy, Mobile Drawer, Progress Bar & Scroll-To-Top
 */

class NavigationEngine {
  constructor() {
    this.header = document.querySelector('.header');
    this.progressBar = document.querySelector('.scroll-progress-bar');
    this.scrollTopBtn = document.getElementById('scroll-top-btn');
    this.mobileToggle = document.getElementById('mobile-nav-toggle');
    this.mobileDrawer = document.getElementById('mobile-drawer');
    this.navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    this.sections = document.querySelectorAll('section[id]');

    this.lastScrollY = 0;

    this.init();
  }

  init() {
    this.bindScrollEvents();
    this.bindMobileDrawer();
    this.bindSmoothScroll();
    this.bindScrollTop();
  }

  bindScrollEvents() {
    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;

      // 1. Header Scrolled State & Hide/Show
      if (this.header) {
        if (currentScrollY > 40) {
          this.header.classList.add('scrolled');
        } else {
          this.header.classList.remove('scrolled');
        }

        // Hide on scroll down, show on scroll up (only when scrolled past 250px)
        if (currentScrollY > 250 && currentScrollY > this.lastScrollY && !this.mobileDrawer?.classList.contains('open')) {
          this.header.classList.add('hidden');
        } else {
          this.header.classList.remove('hidden');
        }
      }

      this.lastScrollY = currentScrollY;

      // 2. Top Scroll Progress Bar
      if (this.progressBar) {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = totalHeight > 0 ? (currentScrollY / totalHeight) * 100 : 0;
        this.progressBar.style.width = `${progress}%`;
      }

      // 3. Scroll-to-Top Button Visibility
      if (this.scrollTopBtn) {
        if (currentScrollY > 400) {
          this.scrollTopBtn.classList.add('visible');
        } else {
          this.scrollTopBtn.classList.remove('visible');
        }
      }

      // 4. Scroll Spy - Active Nav Link
      this.updateScrollSpy(currentScrollY);
    }, { passive: true });
  }

  updateScrollSpy(scrollY) {
    const scrollPosition = scrollY + 140;

    this.sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        this.navLinks.forEach((link) => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }

  bindMobileDrawer() {
    if (!this.mobileToggle || !this.mobileDrawer) return;

    this.mobileToggle.addEventListener('click', () => {
      const isOpen = this.mobileDrawer.classList.contains('open');
      if (isOpen) {
        this.closeMobileDrawer();
      } else {
        this.openMobileDrawer();
      }
    });

    // Close mobile drawer when clicking any nav link
    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        this.closeMobileDrawer();
      });
    });
  }

  openMobileDrawer() {
    this.mobileDrawer.classList.add('open');
    this.mobileToggle.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  closeMobileDrawer() {
    this.mobileDrawer.classList.remove('open');
    this.mobileToggle.classList.remove('open');
    document.body.style.overflow = '';
  }

  bindSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#' || !targetId.startsWith('#')) return;

        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          const headerOffset = 70;
          const elementPosition = targetEl.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  bindScrollTop() {
    if (!this.scrollTopBtn) return;
    this.scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.navEngine = new NavigationEngine();
});
