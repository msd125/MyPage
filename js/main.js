// =========================================
// MAIN - Initialization and Content Injection
// =========================================

class WebsiteInitializer {
    constructor() {
        this.config = CONFIG;
        this.currentLang = 'ar';
        
        this.init();
    }
    
    init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.build());
        } else {
            this.build();
        }
        
        // Listen for language changes to rebuild content
        window.addEventListener('langChanged', (e) => {
            this.currentLang = e.detail.lang;
            this.buildContentSections();
        });
    }
    
    build() {
        this.buildExperienceTimeline();
        this.buildExpertiseGrid();
        this.buildProjectsGrid();
        this.buildAchievementsGrid();
        this.buildEducationGrid();
        this.setupContactForm();
    }
    
    buildContentSections() {
        // Rebuild dynamic sections when language changes
        this.buildExperienceTimeline();
        this.buildExpertiseGrid();
        this.buildProjectsGrid();
        this.buildAchievementsGrid();
        this.buildEducationGrid();
    }
    
    // Build Experience Timeline
    buildExperienceTimeline() {
        const timeline = document.getElementById('timeline');
        if (!timeline) return;
        
        timeline.innerHTML = this.config.experience.map((exp, index) => {
            const isRtl = this.currentLang === 'ar';
            const org = isRtl ? exp.org : exp.orgEn;
            const date = isRtl ? exp.date : exp.dateEn;
            const role = isRtl ? exp.role : exp.roleEn;
            const details = isRtl ? exp.details : exp.detailsEn;
            
            return `
                <div class="experience-item" style="animation-delay: ${index * 0.1}s">
                    <div class="experience-marker"></div>
                    <div class="experience-content">
                        <div class="experience-header">
                            <div class="experience-org">${this.escapeHtml(org)}</div>
                            <div class="experience-date">${this.escapeHtml(date)}</div>
                        </div>
                        <span class="experience-role">${this.escapeHtml(role)}</span>
                        <div class="experience-details">
                            <ul>
                                ${details.map(d => `<li>${this.escapeHtml(d)}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    // Build Expertise Grid
    buildExpertiseGrid() {
        const grid = document.getElementById('expertise-grid');
        if (!grid) return;
        
        const categoryIcons = ['🏢', '📊', '🤖', '👔', '🏗️'];
        
        grid.innerHTML = this.config.expertise.map((cat, index) => {
            const isRtl = this.currentLang === 'ar';
            const title = isRtl ? cat.title : cat.titleEn;
            const items = isRtl ? cat.items : cat.itemsEn;
            
            return `
                <div class="expertise-category" style="animation-delay: ${index * 0.1}s">
                    <div class="expertise-category-header">
                        <div class="expertise-category-icon">${categoryIcons[index] || '💼'}</div>
                        <h3>${this.escapeHtml(title)}</h3>
                    </div>
                    <ul class="expertise-list">
                        ${items.map(item => `<li>${this.escapeHtml(item)}</li>`).join('')}
                    </ul>
                </div>
            `;
        }).join('');
    }
    
    // Build Projects Grid
    buildProjectsGrid() {
        const grid = document.getElementById('projects-grid');
        if (!grid) return;
        
        grid.innerHTML = this.config.projects.map((project, index) => {
            const isRtl = this.currentLang === 'ar';
            const title = isRtl ? project.title : project.titleEn;
            const category = isRtl ? project.category : project.categoryEn;
            const description = isRtl ? project.description : project.descriptionEn;
            const technologies = isRtl ? project.technologies : project.technologiesEn;
            const linkText = isRtl ? project.linkText : project.linkTextEn;
            
            return `
                <div class="project-card" style="animation-delay: ${index * 0.1}s">
                    <img src="${project.image}" alt="${this.escapeHtml(title)}" class="project-image" loading="lazy" onerror="this.style.display='none'">
                    <div class="project-content">
                        <span class="project-category">${this.escapeHtml(category)}</span>
                        <h3 class="project-title">${this.escapeHtml(title)}</h3>
                        <p class="project-description">${this.escapeHtml(description)}</p>
                        <div class="project-tags">
                            ${technologies.map(tech => `<span class="project-tag">${this.escapeHtml(tech)}</span>`).join('')}
                        </div>
                    </div>
                    <div class="project-actions">
                        <a href="${project.link}" class="btn btn-primary" target="_blank" rel="noopener noreferrer">${this.escapeHtml(linkText)}</a>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    // Build Achievements Grid
    buildAchievementsGrid() {
        const grid = document.getElementById('achievements-grid');
        if (!grid) return;
        
        const achievementIcons = ['📈', '🗄️', '📁', '📊', '🧠', '📜'];
        
        grid.innerHTML = this.config.achievements.map((ach, index) => {
            const isRtl = this.currentLang === 'ar';
            const title = isRtl ? ach.title : ach.titleEn;
            const description = isRtl ? ach.description : ach.descriptionEn;
            
            return `
                <div class="achievement-card" style="animation-delay: ${index * 0.1}s">
                    <div class="achievement-icon">${achievementIcons[index] || '🏆'}</div>
                    <h4>${this.escapeHtml(title)}</h4>
                    <p>${this.escapeHtml(description)}</p>
                </div>
            `;
        }).join('');
    }
    
    // Build Education Grid
    buildEducationGrid() {
        const grid = document.getElementById('education-grid');
        if (!grid) return;
        
        grid.innerHTML = this.config.education.map((edu, index) => {
            const isRtl = this.currentLang === 'ar';
            const degree = isRtl ? edu.degree : edu.degreeEn;
            const institution = isRtl ? edu.institution : edu.institutionEn;
            const details = isRtl ? edu.details : edu.detailsEn;
            
            return `
                <div class="education-card" style="animation-delay: ${index * 0.1}s">
                    <div class="education-degree">${this.escapeHtml(degree)}</div>
                    <div class="education-institution">${this.escapeHtml(institution)}</div>
                    <div class="education-details">${this.escapeHtml(details)}</div>
                </div>
            `;
        }).join('');
    }
    
    // Setup Contact Form
    setupContactForm() {
        const form = document.getElementById('contact-form');
        const messageEl = document.getElementById('form-message');
        
        if (!form) return;
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(form);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            // Basic validation
            if (!name || !email || !subject || !message) {
                this.showFormMessage(messageEl, this.currentLang === 'ar' ? 'يرجى ملء جميع الحقول' : 'Please fill in all fields', 'error');
                return;
            }
            
            // Simulate form submission (no backend)
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = this.currentLang === 'ar' ? 'جاري الإرسال...' : 'Sending...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                form.reset();
                this.showFormMessage(messageEl, this.currentLang === 'ar' ? 'تم إرسال الرسالة بنجاح! سنرد عليك في أقرب وقت.' : 'Message sent successfully! We will get back to you as soon as possible.', 'success');
            }, 1500);
        });
    }
    
    showFormMessage(element, text, type) {
        element.textContent = text;
        element.className = `form-message show ${type}`;
        element.setAttribute('aria-live', 'polite');
        
        setTimeout(() => {
            element.classList.remove('show');
        }, 5000);
    }
    
    // Utility: Escape HTML to prevent XSS
    escapeHtml(text) {
        if (!text) return '';
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize website
const websiteInitializer = new WebsiteInitializer();