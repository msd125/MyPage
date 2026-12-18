// =========================================
// THEME - Dark/Light Mode
// =========================================

class ThemeManager {
    constructor() {
        this.themeKey = 'myPage-theme';
        this.defaultTheme = 'dark';
        this.themeToggle = document.getElementById('theme-toggle');
        this.mobileThemeToggle = document.getElementById('mobile-theme-toggle');
        this.iconMap = {
            dark: '🌙',
            light: '☀️'
        };
        
        this.init();
    }
    
    init() {
        // Load saved theme or detect system preference
        const savedTheme = localStorage.getItem(this.themeKey);
        const systemTheme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
        const theme = savedTheme || systemTheme;
        
        this.setTheme(theme);
        this.setupEventListeners();
    }
    
    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem(this.themeKey, theme);
        
        // Update toggle icons
        const icon = this.iconMap[theme] || '🌙';
        
        if (this.themeToggle) {
            const iconSpan = this.themeToggle.querySelector('span');
            if (iconSpan) iconSpan.textContent = icon;
        }
        
        if (this.mobileThemeToggle) {
            const iconSpan = this.mobileThemeToggle.querySelector('span');
            if (iconSpan) iconSpan.textContent = icon;
        }
    }
    
    toggle() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        this.setTheme(newTheme);
    }
    
    setupEventListeners() {
        if (this.themeToggle) {
            this.themeToggle.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggle();
            });
        }
        
        if (this.mobileThemeToggle) {
            this.mobileThemeToggle.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggle();
            });
        }
        
        // Listen for system theme changes
        window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
            if (!localStorage.getItem(this.themeKey)) {
                this.setTheme(e.matches ? 'light' : 'dark');
            }
        });
    }
}

// Initialize theme manager
const themeManager = new ThemeManager();