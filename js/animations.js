/**
 * DARSHAN MALHI - ANIMATIONS & INTERACTION ENGINE
 * Particle Canvas, Counter Numbers, 3D Tilt, Scroll Observer & Typewriter
 * Clean Native Cursor (Zero Interference)
 */

class AnimationEngine {
  constructor() {
    this.initParticleCanvas();
    this.initScrollReveal();
    this.initTypewriter();
    this.initTiltEffects();
  }

  /* --- 1. PARTICLE CANVAS ENGINE --- */
  initParticleCanvas() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = [];
    const particleCount = window.innerWidth < 768 ? 25 : 50;
    const connectionDistance = 120;
    let mouse = { x: null, y: null, radius: 140 };

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.x;
      mouse.y = e.y;
    });

    window.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.6;
        this.vy = (Math.random() - 0.5) * 0.6;
        this.radius = Math.random() * 2 + 1;
        this.color = Math.random() > 0.5 ? 'rgba(0, 240, 255, ' : 'rgba(168, 85, 247, ';
        this.baseAlpha = Math.random() * 0.4 + 0.2;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            const dirX = (dx / dist) * force * 2.5;
            const dirY = (dy / dist) * force * 2.5;
            this.x -= dirX;
            this.y -= dirY;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${this.color}${this.baseAlpha})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = 'rgba(0, 240, 255, 0.5)';
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDistance) {
            const opacity = (1 - dist / connectionDistance) * 0.16;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0, 240, 255, ${opacity})`;
            ctx.lineWidth = 1;
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }

      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      requestAnimationFrame(animate);
    }

    animate();
  }

  /* --- 2. SCROLL REVEAL & STATS COUNTERS --- */
  initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');

    // Immediately reveal hero elements
    document.querySelectorAll('.hero-section .reveal').forEach(el => el.classList.add('active'));

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');

            const counters = entry.target.querySelectorAll('[data-counter]');
            counters.forEach((counter) => this.animateCounter(counter));

            const skillBars = entry.target.querySelectorAll('.skill-bar-fill');
            skillBars.forEach((bar) => {
              const targetWidth = bar.getAttribute('data-percent');
              if (targetWidth) {
                bar.style.width = `${targetWidth}%`;
              }
            });

            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    reveals.forEach((el) => observer.observe(el));
  }

  animateCounter(counterEl) {
    if (counterEl.dataset.animated === 'true') return;
    counterEl.dataset.animated = 'true';

    const target = parseInt(counterEl.getAttribute('data-counter'), 10);
    const duration = 1800;
    const startTime = performance.now();

    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      const currentVal = Math.floor(easeProgress * target);

      counterEl.textContent = currentVal;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counterEl.textContent = target;
      }
    };

    requestAnimationFrame(update);
  }

  /* --- 3. TYPEWRITER EFFECT --- */
  initTypewriter() {
    const target = document.getElementById('hero-typewriter-text');
    if (!target) return;

    const roles = [
      "Frontend Developer",
      "JavaScript Specialist",
      "UI/UX Craftsman",
      "Creative Web Designer",
      "Responsive Web Architect"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 85;
    const deletingSpeed = 40;
    const delayBetween = 2000;

    function type() {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        target.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
      } else {
        target.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
      }

      let timeout = isDeleting ? deletingSpeed : typingSpeed;

      if (!isDeleting && charIndex === currentRole.length) {
        timeout = delayBetween;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        timeout = 350;
      }

      setTimeout(type, timeout);
    }

    type();
  }

  /* --- 4. 3D TILT EFFECT FOR CODE CARD --- */
  initTiltEffects() {
    const tiltCards = document.querySelectorAll('.tilt-card');
    if (window.innerWidth < 992) return;

    tiltCards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      });
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.animationEngine = new AnimationEngine();
});
