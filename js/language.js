/* =========================================================
   LANGUAGE — Arabic (RTL) / English (LTR) in-place switching
   Elements:
     [data-ar][data-en]                       → textContent
     [data-ar-placeholder][data-en-placeholder] → placeholder
     [data-ar-label][data-en-label]           → aria-label
     [data-ar-content][data-en-content]       → content (meta tags)
   ========================================================= */
(function () {
    var KEY = 'myPage-lang';
    var lang = 'ar';
    try { lang = localStorage.getItem(KEY) || 'ar'; } catch (e) { /* storage unavailable */ }

    function pick(el, suffix) {
        return lang === 'ar' ? el.getAttribute('data-ar' + suffix) : el.getAttribute('data-en' + suffix);
    }

    function apply(next) {
        lang = next === 'en' ? 'en' : 'ar';
        try { localStorage.setItem(KEY, lang); } catch (e) { /* storage unavailable */ }

        var root = document.documentElement;
        root.lang = lang;
        root.dir = lang === 'ar' ? 'rtl' : 'ltr';

        // Text content
        document.querySelectorAll('[data-ar][data-en]').forEach(function (el) {
            var tag = el.tagName;
            if (tag === 'INPUT' || tag === 'TEXTAREA') return;
            el.textContent = pick(el, '');
        });

        // Placeholders
        document.querySelectorAll('[data-ar-placeholder][data-en-placeholder]').forEach(function (el) {
            el.setAttribute('placeholder', pick(el, '-placeholder'));
        });

        // Aria labels
        document.querySelectorAll('[data-ar-label][data-en-label]').forEach(function (el) {
            el.setAttribute('aria-label', pick(el, '-label'));
        });

        // Meta content / image alt text
        document.querySelectorAll('[data-ar-content][data-en-content]').forEach(function (el) {
            var val = lang === 'ar' ? el.getAttribute('data-ar-content') : el.getAttribute('data-en-content');
            if (el.tagName === 'IMG') el.setAttribute('alt', val);
            else el.setAttribute('content', val);
        });

        // Language-matched documents (CV PDF)
        document.querySelectorAll('[data-cv-pdf]').forEach(function (a) {
            var href = lang === 'en' ? a.getAttribute('data-pdf-en') : a.getAttribute('data-pdf-ar');
            if (href) a.setAttribute('href', href);
        });

        // Language buttons state
        document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
            var on = btn.getAttribute('data-lang-btn') === lang;
            btn.classList.toggle('active', on);
            btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        });

        document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
    }

    window.PageLang = {
        get: function () { return lang; },
        t: function (ar, en) { return lang === 'ar' ? ar : en; },
        set: apply
    };

    document.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-lang-btn]');
        if (!btn) return;
        apply(btn.getAttribute('data-lang-btn'));
    });

    apply(lang);
})();
