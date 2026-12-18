// =========================================
// LANGUAGE - Arabic/English i18n
// =========================================

class LanguageManager {
    constructor() {
        this.langKey = 'myPage-lang';
        this.defaultLang = 'ar';
        this.langSwitcher = document.getElementById('lang-switcher');
        this.currentLang = localStorage.getItem(this.langKey) || this.defaultLang;
        
        this.init();
    }
    
    init() {
        this.setLanguage(this.currentLang);
        this.setupEventListeners();
    }
    
    setLanguage(lang) {
        this.currentLang = lang;
        localStorage.setItem(this.langKey, lang);
        
        // Update HTML attributes
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        
        // Update language buttons
        const buttons = document.querySelectorAll('.lang-btn');
        buttons.forEach(btn => {
            const btnLang = btn.getAttribute('data-lang');
            if (btnLang === lang) {
                btn.classList.add('active');
                btn.setAttribute('aria-pressed', 'true');
            } else {
                btn.classList.remove('active');
                btn.setAttribute('aria-pressed', 'false');
            }
        });
        
        // Translate all elements with data-ar and data-en attributes
        this.translateElements();
        
        // Dispatch custom event for other modules
        window.dispatchEvent(new CustomEvent('langChanged', { detail: { lang } }));
    }
    
    translateElements() {
        const elements = document.querySelectorAll('[data-ar][data-en]');
        
        elements.forEach(el => {
            const arText = el.getAttribute('data-ar');
            const enText = el.getAttribute('data-en');
            
            if (this.currentLang === 'ar') {
                el.textContent = arText;
            } else {
                el.textContent = enText;
            }
        });
        
        // Handle placeholder attributes
        const placeholderElements = document.querySelectorAll('[data-ar-placeholder][data-en-placeholder]');
        placeholderElements.forEach(el => {
            const arPlaceholder = el.getAttribute('data-ar-placeholder');
            const enPlaceholder = el.getAttribute('data-en-placeholder');
            
            if (this.currentLang === 'ar') {
                el.placeholder = arPlaceholder;
            } else {
                el.placeholder = enPlaceholder;
            }
        });
    }
    
    toggle() {
        const newLang = this.currentLang === 'ar' ? 'en' : 'ar';
        this.setLanguage(newLang);
    }
    
    setupEventListeners() {
        if (this.langSwitcher) {
            const buttons = this.langSwitcher.querySelectorAll('.lang-btn');
            buttons.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    const lang = btn.getAttribute('data-lang');
                    this.setLanguage(lang);
                });
            });
        }
    }
}

// Initialize language manager
const languageManager = new LanguageManager();