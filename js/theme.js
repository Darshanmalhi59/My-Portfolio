/**
 * DARSHAN MALHI - THEME CONTROLLER
 * Dark / Light Mode Switcher with LocalStorage Memory
 */

class ThemeEngine {
  constructor() {
    this.themeToggleBtn = document.getElementById('theme-toggle-btn');
    this.currentTheme = localStorage.getItem('dm_portfolio_theme') || 'dark';

    this.init();
  }

  init() {
    this.applyTheme(this.currentTheme);

    if (this.themeToggleBtn) {
      this.themeToggleBtn.addEventListener('click', () => {
        this.toggleTheme();
      });
    }
  }

  applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('dm_portfolio_theme', theme);
    this.currentTheme = theme;

    if (this.themeToggleBtn) {
      this.themeToggleBtn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
      this.themeToggleBtn.setAttribute('title', theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode');
      this.themeToggleBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode');
    }
  }

  toggleTheme() {
    const nextTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
    this.applyTheme(nextTheme);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.themeEngine = new ThemeEngine();
});
