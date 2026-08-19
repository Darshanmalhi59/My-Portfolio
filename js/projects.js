/**
 * DARSHAN MALHI - PROJECTS & FILTER ENGINE
 * Category Filtering and Project Visual Utilities
 */

class ProjectsEngine {
  constructor() {
    this.filterButtons = document.querySelectorAll('.filter-btn');
    this.init();
  }

  init() {
    this.bindFilters();
  }

  /* Generate Rich Aesthetic SVG Thumbnails for projects in modals */
  generateProjectVisual(project) {
    const accents = {
      cyan: { primary: '#00f0ff', secondary: '#0284c7', glow: 'rgba(0, 240, 255, 0.25)' },
      violet: { primary: '#c084fc', secondary: '#9333ea', glow: 'rgba(168, 85, 247, 0.25)' },
      emerald: { primary: '#10b981', secondary: '#059669', glow: 'rgba(16, 185, 129, 0.25)' },
      amber: { primary: '#f59e0b', secondary: '#d97706', glow: 'rgba(245, 158, 11, 0.25)' }
    };

    const color = accents[project.badgeColor] || accents.cyan;

    return `
      <svg class="project-card-img" viewBox="0 0 600 380" fill="none" xmlns="http://www.w3.org/2000/svg" style="background:#0b0d17;">
        <defs>
          <linearGradient id="grad_${project.id}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${color.primary}" stop-opacity="0.8"/>
            <stop offset="100%" stop-color="${color.secondary}" stop-opacity="0.3"/>
          </linearGradient>
        </defs>
        
        <circle cx="300" cy="190" r="140" fill="${color.glow}" filter="blur(40px)"/>
        <rect x="40" y="35" width="520" height="310" rx="14" fill="#131625" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
        <rect x="40" y="35" width="520" height="38" rx="14" fill="#1a1e32"/>
        <circle cx="65" cy="54" r="5" fill="#ff5f56"/>
        <circle cx="82" cy="54" r="5" fill="#ffbd2e"/>
        <circle cx="99" cy="54" r="5" fill="#27c93f"/>
        
        <rect x="130" y="44" width="340" height="20" rx="6" fill="rgba(0,0,0,0.3)"/>
        <text x="300" y="58" fill="#64748b" font-family="'JetBrains Mono', monospace" font-size="10" text-anchor="middle">darshanmalhi.dev/${project.id}</text>
        
        <rect x="70" y="100" width="220" height="22" rx="4" fill="url(#grad_${project.id})"/>
        <rect x="70" y="132" width="320" height="10" rx="3" fill="rgba(255,255,255,0.2)"/>
        <rect x="70" y="148" width="260" height="10" rx="3" fill="rgba(255,255,255,0.1)"/>
        
        <rect x="70" y="175" width="90" height="26" rx="13" fill="${color.primary}"/>
        <rect x="170" y="175" width="90" height="26" rx="13" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/>

        <rect x="70" y="225" width="135" height="95" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)"/>
        <rect x="220" y="225" width="135" height="95" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)"/>
        <rect x="370" y="225" width="160" height="95" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)"/>
      </svg>
    `;
  }

  /* Handle Filter Button Clicking */
  bindFilters() {
    this.filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const filterVal = btn.getAttribute('data-filter');
        const projectItems = document.querySelectorAll('.project-card-item');

        projectItems.forEach((item) => {
          const itemCat = item.getAttribute('data-category');
          if (filterVal === 'all' || itemCat === filterVal) {
            item.classList.remove('hide');
            item.style.display = 'flex';
          } else {
            item.classList.add('hide');
            item.style.display = 'none';
          }
        });
      });
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.projectsEngine = new ProjectsEngine();
});
