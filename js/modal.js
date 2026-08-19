/**
 * DARSHAN MALHI - UNIVERSAL MODAL SYSTEM
 * Project Details, Case Studies, Certifications, CV Preview, and Blog Reader
 */

class ModalEngine {
  constructor() {
    this.modalBackdrop = document.getElementById('modal-backdrop');
    this.modalContent = document.getElementById('modal-dynamic-content');
    this.modalCloseBtn = document.getElementById('modal-close-btn');

    this.init();
  }

  init() {
    if (this.modalCloseBtn) {
      this.modalCloseBtn.addEventListener('click', () => this.closeModal());
    }

    if (this.modalBackdrop) {
      this.modalBackdrop.addEventListener('click', (e) => {
        if (e.target === this.modalBackdrop) {
          this.closeModal();
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeModal();
      }
    });
  }

  openModal(htmlContent) {
    if (!this.modalBackdrop || !this.modalContent) return;
    this.modalContent.innerHTML = htmlContent;
    this.modalBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    if (!this.modalBackdrop) return;
    this.modalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* --- 1. PROJECT DETAILS MODAL --- */
  openProjectModal(projectId) {
    const project = PORTFOLIO_DATA.projects.find((p) => p.id === projectId);
    if (!project) return;

    const html = `
      <div class="project-modal-view">
        <span class="project-category-badge">${project.tag}</span>
        <h2 style="font-size: clamp(1.8rem, 3.5vw, 2.4rem); margin: 0.5rem 0 1.2rem 0;">${project.title}</h2>
        
        <div style="border-radius: var(--radius-lg); overflow: hidden; margin-bottom: 1.8rem; border: 1px solid var(--border-glass); aspect-ratio: 16 / 10; background: #0b0d17;">
          <img src="${project.imagePath}" alt="${project.title}" style="width: 100%; height: 100%; object-fit: cover;">
        </div>

        <h4 style="color: var(--cyan-400); margin-bottom: 0.6rem; font-size: 1.15rem;">Project Overview</h4>
        <p style="font-size: 1.02rem; line-height: 1.75; margin-bottom: 1.5rem;">${project.fullDesc}</p>

        <div style="background: rgba(0,0,0,0.3); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: 1.4rem; margin-bottom: 1.5rem;">
          <h4 style="color: var(--violet-400); margin-bottom: 0.4rem; font-size: 1.05rem;">🎯 The Core Challenge</h4>
          <p style="font-size: 0.95rem; line-height: 1.7; margin-bottom: 1.2rem;">${project.challenge}</p>
          
          <h4 style="color: var(--emerald-400); margin-bottom: 0.4rem; font-size: 1.05rem;">💡 Engineering Solution</h4>
          <p style="font-size: 0.95rem; line-height: 1.7;">${project.solution}</p>
        </div>

        <h4 style="margin-bottom: 0.6rem;">Technologies Applied</h4>
        <div class="project-tech-tags" style="margin-bottom: 2rem;">
          ${project.technologies.map(t => `<span class="tech-tag-pill" style="font-size: 0.85rem; padding: 0.4rem 0.9rem;">${t}</span>`).join('')}
        </div>

        <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
          <a href="${project.githubUrl}" target="_blank" class="btn btn-primary" rel="noopener">
            <span>View Source on GitHub</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
          <a href="https://wa.me/923363924510?text=Hi%20Darshan,%20I%20want%20to%20hire%20you%20for%20a%20project%20like%20${encodeURIComponent(project.title)}!" target="_blank" class="btn btn-secondary" rel="noopener">
            <span>Hire Me for Similar Build</span>
          </a>
          <button class="btn btn-outline" onclick="modalEngine.closeModal()">
            <span>Close Preview</span>
          </button>
        </div>
      </div>
    `;

    this.openModal(html);
  }

  /* --- 2. CERTIFICATE MODAL --- */
  openCertModal(certId) {
    const cert = PORTFOLIO_DATA.certifications.find((c) => c.id === certId);
    if (!cert) return;

    const html = `
      <div style="padding: 0.5rem; text-align: center;">
        <div style="border-radius: var(--radius-lg); overflow: hidden; margin-bottom: 1.8rem; border: 1px solid var(--border-glass); box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
          <img src="${cert.imagePath}" alt="${cert.title}" style="width: 100%; height: auto; display: block;">
        </div>

        <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
          <a href="https://github.com/Darshanmalhi59" target="_blank" class="btn btn-primary" rel="noopener">
            <span>Verify on GitHub Profile</span>
          </a>
          <button class="btn btn-secondary" onclick="modalEngine.closeModal()">
            <span>Done</span>
          </button>
        </div>
      </div>
    `;

    this.openModal(html);
  }

  /* --- 3. BLOG ARTICLE MODAL --- */
  openBlogModal(blogId) {
    const post = PORTFOLIO_DATA.blog.find((b) => b.id === blogId);
    if (!post) return;

    const html = `
      <div class="blog-modal-view">
        <div class="blog-meta-row" style="margin-bottom: 0.8rem;">
          <span class="blog-category-tag">${post.category}</span>
          <span class="blog-read-time">${post.date} • ${post.readTime}</span>
        </div>
        <h2 style="font-size: clamp(1.8rem, 3.5vw, 2.2rem); margin-bottom: 1.5rem;">${post.title}</h2>
        
        <div style="font-size: 1.05rem; line-height: 1.8; color: var(--text-secondary);">
          <p style="font-size: 1.15rem; color: var(--text-primary); margin-bottom: 1.5rem; font-weight: 500;">
            ${post.excerpt}
          </p>
          <div style="border-top: 1px solid var(--border-subtle); padding-top: 1.5rem;">
            ${post.content.replace(/\n\n/g, '<br><br>')}
          </div>
        </div>

        <div style="margin-top: 2.5rem; border-top: 1px solid var(--border-subtle); padding-top: 1.5rem; display: flex; justify-content: space-between; align-items: center;">
          <div style="font-size: 0.9rem; color: var(--text-muted);">Written by Darshan Malhi (Dashu Raja)</div>
          <button class="btn btn-secondary btn-sm" onclick="modalEngine.closeModal()">Close</button>
        </div>
      </div>
    `;

    this.openModal(html);
  }

  /* --- 4. CV PREVIEW MODAL --- */
  openCVModal() {
    const p = PORTFOLIO_DATA.personal;
    const html = `
      <div style="padding: 0.5rem;">
        <div style="text-align: center; margin-bottom: 2rem; border-bottom: 1px solid var(--border-subtle); padding-bottom: 1.5rem;">
          <h2 style="font-size: 2.2rem; margin-bottom: 0.3rem;">${p.name}</h2>
          <p style="color: var(--cyan-400); font-family: var(--font-mono); font-size: 1rem; margin-bottom: 0.5rem;">${p.title}</p>
          <p style="font-size: 0.9rem; color: var(--text-muted);">${p.email} • ${p.phoneInternational} • ${p.location}</p>
        </div>

        <div style="display: flex; flex-direction: column; gap: 1.5rem; margin-bottom: 2rem;">
          <div>
            <h4 style="color: var(--cyan-400); font-size: 1.1rem; margin-bottom: 0.4rem;">Executive Summary</h4>
            <p style="font-size: 0.95rem; line-height: 1.7;">${p.bioLong}</p>
          </div>

          <div>
            <h4 style="color: var(--violet-400); font-size: 1.1rem; margin-bottom: 0.6rem;">Core Technical Skills</h4>
            <div class="project-tech-tags">
              <span class="tech-tag-pill">HTML5 / Semantic Markup (95%)</span>
              <span class="tech-tag-pill">CSS3 / Grid & Flexbox (92%)</span>
              <span class="tech-tag-pill">JavaScript ES6+ (88%)</span>
              <span class="tech-tag-pill">Responsive Design (96%)</span>
              <span class="tech-tag-pill">Git / GitHub Workflow</span>
              <span class="tech-tag-pill">Web APIs & Async JS</span>
            </div>
          </div>

          <div>
            <h4 style="color: var(--emerald-400); font-size: 1.1rem; margin-bottom: 0.6rem;">Key Milestones</h4>
            <ul style="list-style: disc; padding-left: 1.2rem; font-size: 0.92rem; color: var(--text-secondary); display: flex; flex-direction: column; gap: 0.4rem;">
              <li>Engineered 25+ responsive websites & interactive web apps with clean architecture.</li>
              <li>Built zero-dependency educational institute portals scoring 99/100 on Google PageSpeed.</li>
              <li>GitHub Profile: <strong>github.com/Darshanmalhi59</strong></li>
            </ul>
          </div>
        </div>

        <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
          <a href="${p.whatsappUrl}" target="_blank" class="btn btn-primary" rel="noopener">
            <span>Hire Darshan on WhatsApp</span>
          </a>
          <button class="btn btn-secondary" onclick="window.print()">
            <span>Print / Save PDF</span>
          </button>
          <button class="btn btn-outline" onclick="modalEngine.closeModal()">
            <span>Close</span>
          </button>
        </div>
      </div>
    `;

    this.openModal(html);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.modalEngine = new ModalEngine();
});
