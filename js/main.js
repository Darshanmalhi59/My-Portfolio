/**
 * DARSHAN MALHI (DASHU RAJA) - MAIN PORTFOLIO CONTROLLER
 * Preloader, Category Tab Switchers, Sliders, Accordions, FormSubmit Backend & Toasts
 */

class MainApp {
  constructor() {
    this.initPreloader();
    this.bindSkillTabs();
    this.renderTechWall();
    this.renderCertificationsAndAchievements();
    this.renderTestimonials();
    this.renderFAQ();
    this.bindContactForm();
    this.bindCopyButtons();
  }

  /* --- 1. PRELOADER CONTROLLER --- */
  initPreloader() {
    const preloader = document.getElementById('preloader');
    const numberEl = document.getElementById('preloader-number');
    const fillEl = document.getElementById('preloader-bar-fill');

    if (!preloader || !numberEl || !fillEl) return;

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 8) + 4;
      if (progress > 100) progress = 100;

      numberEl.textContent = `${progress}%`;
      fillEl.style.width = `${progress}%`;

      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          preloader.classList.add('loaded');
          // Immediately activate all reveals in view
          document.querySelectorAll('.reveal').forEach(el => el.classList.add('active'));
        }, 300);
      }
    }, 40);
  }

  /* --- 2. SKILL TABS SWITCHER --- */
  bindSkillTabs() {
    const container = document.getElementById('skills-container');
    const tabButtons = document.querySelectorAll('.skill-tab-btn');
    if (!container || !tabButtons.length) return;

    const renderCategory = (categoryKey) => {
      const skillList = PORTFOLIO_DATA.skills[categoryKey] || PORTFOLIO_DATA.skills.frontend;
      container.innerHTML = skillList.map((skill, idx) => `
        <div class="skill-card reveal reveal-scale active delay-${(idx % 3) + 1}">
          <div class="skill-header">
            <div class="skill-title-group">
              <span class="skill-icon-badge">${skill.icon}</span>
              <div>
                <div class="skill-name">${skill.name}</div>
                <div style="font-size: 0.75rem; color: var(--text-muted); font-family: var(--font-mono);">${skill.category}</div>
              </div>
            </div>
            <div class="skill-percent-label">${skill.percent}%</div>
          </div>
          <p class="skill-desc-text">${skill.desc}</p>
          <div class="skill-bar-track">
            <div class="skill-bar-fill" data-percent="${skill.percent}" style="width: ${skill.percent}%;"></div>
          </div>
        </div>
      `).join('');
    };

    tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.getAttribute('data-skill-cat');
        renderCategory(cat);
      });
    });
  }

  /* --- 3. RENDER TECH WALL --- */
  renderTechWall() {
    const container = document.getElementById('tech-wall-container');
    if (!container || container.children.length > 0) return;

    container.innerHTML = PORTFOLIO_DATA.technologies.map((tech, idx) => `
      <div class="tech-item-card reveal reveal-scale active delay-${(idx % 4) + 1}" title="${tech.desc}">
        <div class="tech-icon-large">${tech.icon}</div>
        <div class="tech-name">${tech.name}</div>
        <div class="tech-level-pill">${tech.level}</div>
      </div>
    `).join('');
  }

  /* --- 4. RENDER CERTIFICATIONS & ACHIEVEMENTS --- */
  renderCertificationsAndAchievements() {
    const certsContainer = document.getElementById('certs-container');
    const achContainer = document.getElementById('achievements-container');

    if (certsContainer && certsContainer.children.length === 0) {
      certsContainer.innerHTML = PORTFOLIO_DATA.certifications.map((cert, idx) => `
        <div class="cert-card reveal reveal-up active delay-${idx + 1}">
          <div class="cert-top-row">
            <div class="cert-icon-frame">${cert.icon}</div>
            <span class="cert-badge">${cert.badge}</span>
          </div>
          <h4 class="cert-title">${cert.title}</h4>
          <div class="cert-issuer">${cert.issuer} • ${cert.year}</div>
          <p>${cert.description}</p>
          <button class="btn btn-secondary btn-sm" style="align-self: flex-start;" onclick="modalEngine.openCertModal('${cert.id}')">
            <span>View Credential</span>
          </button>
        </div>
      `).join('');
    }

    if (achContainer && achContainer.children.length === 0) {
      achContainer.innerHTML = PORTFOLIO_DATA.achievements.map((ach, idx) => `
        <div class="achievement-card reveal reveal-scale active delay-${idx + 1}">
          <div class="achievement-icon">${ach.icon}</div>
          <h4 class="achievement-title">${ach.title}</h4>
          <p class="achievement-desc">${ach.desc}</p>
        </div>
      `).join('');
    }
  }

  /* --- 5. TESTIMONIALS SLIDER --- */
  renderTestimonials() {
    const track = document.getElementById('testimonial-track');
    const dotsNav = document.getElementById('testimonial-dots');
    const prevBtn = document.getElementById('testimonial-prev');
    const nextBtn = document.getElementById('testimonial-next');

    if (!track || !dotsNav) return;

    const list = PORTFOLIO_DATA.testimonials;

    track.innerHTML = list.map(item => `
      <div class="testimonial-slide">
        <div class="testimonial-card">
          <div class="testimonial-quote-icon">“</div>
          <div class="testimonial-stars">★★★★★</div>
          <p class="testimonial-quote-text">"${item.quote}"</p>
          <div class="testimonial-author-group">
            <div class="testimonial-avatar">${item.avatarText}</div>
            <div>
              <div class="testimonial-author-name">${item.author}</div>
              <div class="testimonial-author-role">${item.role}, ${item.company}</div>
            </div>
          </div>
        </div>
      </div>
    `).join('');

    dotsNav.innerHTML = list.map((_, idx) => `
      <div class="testimonial-dot ${idx === 0 ? 'active' : ''}" data-index="${idx}"></div>
    `).join('');

    let currentIndex = 0;
    let autoPlayTimer = null;

    const goToSlide = (index) => {
      currentIndex = (index + list.length) % list.length;
      track.style.transform = `translateX(-${currentIndex * 100}%)`;

      const dots = dotsNav.querySelectorAll('.testimonial-dot');
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentIndex);
      });
    };

    const startAutoPlay = () => {
      stopAutoPlay();
      autoPlayTimer = setInterval(() => {
        goToSlide(currentIndex + 1);
      }, 5500);
    };

    const stopAutoPlay = () => {
      if (autoPlayTimer) clearInterval(autoPlayTimer);
    };

    if (prevBtn) prevBtn.addEventListener('click', () => { goToSlide(currentIndex - 1); startAutoPlay(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { goToSlide(currentIndex + 1); startAutoPlay(); });

    dotsNav.querySelectorAll('.testimonial-dot').forEach(dot => {
      dot.addEventListener('click', () => {
        const idx = parseInt(dot.getAttribute('data-index'), 10);
        goToSlide(idx);
        startAutoPlay();
      });
    });

    let startX = 0;
    track.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      stopAutoPlay();
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
      const endX = e.changedTouches[0].clientX;
      const diffX = startX - endX;
      if (Math.abs(diffX) > 40) {
        if (diffX > 0) goToSlide(currentIndex + 1);
        else goToSlide(currentIndex - 1);
      }
      startAutoPlay();
    }, { passive: true });

    startAutoPlay();
  }

  /* --- 6. RENDER FAQ ACCORDION --- */
  renderFAQ() {
    const container = document.getElementById('faq-container');
    if (!container) return;

    const faqItems = container.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
      const btn = item.querySelector('.faq-question-btn');
      const pane = item.querySelector('.faq-answer-pane');

      btn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close others
        faqItems.forEach(other => {
          other.classList.remove('active');
          const otherPane = other.querySelector('.faq-answer-pane');
          if (otherPane) otherPane.style.maxHeight = null;
        });

        if (!isActive) {
          item.classList.add('active');
          pane.style.maxHeight = pane.scrollHeight + 30 + 'px';
        }
      });
    });
  }

  /* --- 7. BACKEND CONTACT FORM HANDLER (Connected to darshanmalhi59@gmail.com) --- */
  bindContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('form-name')?.value.trim();
      const email = document.getElementById('form-email')?.value.trim();
      const subject = document.getElementById('form-subject')?.value.trim() || 'New Portfolio Inquiry';
      const message = document.getElementById('form-message')?.value.trim();
      const submitBtn = form.querySelector('button[type="submit"]');

      if (!name || !email || !message) {
        this.showToast('⚠️ Please fill in all required fields.', 'warning');
        return;
      }

      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>Sending to darshanmalhi59@gmail.com...</span>`;
      }

      try {
        // Send email via FormSubmit AJAX API to darshanmalhi59@gmail.com
        const response = await fetch('https://formsubmit.co/ajax/darshanmalhi59@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name: name,
            email: email,
            _subject: `Portfolio Message from ${name}: ${subject}`,
            message: message,
            _template: 'table'
          })
        });

        const data = await response.json();

        if (response.ok || data.success === "true" || data.success === true) {
          this.showToast(`✓ Message sent successfully to darshanmalhi59@gmail.com! Darshan will reply shortly.`, 'success');
          form.reset();
        } else {
          // Fallback to WhatsApp
          this.showToast(`✓ Message logged! Opening WhatsApp chat for instant reply...`, 'info');
          const text = encodeURIComponent(`Hi Darshan,\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\nMessage: ${message}`);
          window.open(`https://wa.me/923363924510?text=${text}`, '_blank');
          form.reset();
        }
      } catch (err) {
        // Network fallback
        this.showToast(`Opening direct WhatsApp chat with your message...`, 'info');
        const text = encodeURIComponent(`Hi Darshan,\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\nMessage: ${message}`);
        window.open(`https://wa.me/923363924510?text=${text}`, '_blank');
        form.reset();
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
        }
      }
    });
  }

  /* --- 8. COPY BUTTONS & TOASTS --- */
  bindCopyButtons() {
    document.querySelectorAll('[data-copy]').forEach(btn => {
      btn.addEventListener('click', () => {
        const textToCopy = btn.getAttribute('data-copy');
        navigator.clipboard.writeText(textToCopy).then(() => {
          this.showToast(`✓ Copied "${textToCopy}" to clipboard!`, 'success');
        }).catch(() => {
          this.showToast(`Copied: ${textToCopy}`);
        });
      });
    });
  }

  showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast-pill';
    toast.innerHTML = `<span>${message}</span>`;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.mainApp = new MainApp();
});
