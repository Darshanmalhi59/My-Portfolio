/**
 * DARSHAN MALHI - GITHUB DASHBOARD ENGINE
 * Live Repository Cards for @Darshanmalhi59
 */

class GitHubEngine {
  constructor() {
    this.reposContainer = document.getElementById('github-repos-container');
    this.langBarContainer = document.getElementById('github-lang-bar');
    this.langLegendContainer = document.getElementById('github-lang-legend');

    this.init();
  }

  init() {
    this.renderRepos();
    this.renderLanguages();
  }

  renderRepos() {
    if (!this.reposContainer) return;
    const { repos } = PORTFOLIO_DATA.githubActivity;

    this.reposContainer.innerHTML = repos.map((repo) => `
      <a href="${repo.url || 'https://github.com/Darshanmalhi59/My-Portfolio'}" target="_blank" class="github-repo-card" style="text-decoration: none; display: block;" rel="noopener">
        <div class="github-repo-name">${repo.name} ↗</div>
        <p class="github-repo-desc">${repo.desc}</p>
        <div class="github-repo-stats">
          <span>⭐ ${repo.stars}</span>
          <span>🔀 ${repo.forks}</span>
          <span style="color: var(--cyan-400);">● ${repo.lang}</span>
        </div>
      </a>
    `).join('');
  }

  renderLanguages() {
    if (!this.langBarContainer || !this.langLegendContainer) return;
    const { languages } = PORTFOLIO_DATA.githubActivity;

    // Progress slices
    this.langBarContainer.innerHTML = languages.map(lang => `
      <div class="lang-slice" style="width: ${lang.percent}%; background-color: ${lang.color};" title="${lang.name}: ${lang.percent}%"></div>
    `).join('');

    // Legend
    this.langLegendContainer.innerHTML = languages.map(lang => `
      <div class="lang-legend-item">
        <span class="lang-legend-dot" style="background-color: ${lang.color};"></span>
        <span>${lang.name} (${lang.percent}%)</span>
      </div>
    `).join('');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.githubEngine = new GitHubEngine();
});
