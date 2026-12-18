// =========================================================
// LANGUAGE — Arabic / English with RTL/LTR switching
// =========================================================
(function () {
    var KEY = 'myPage-lang';
    var lang = 'ar';
    try { lang = localStorage.getItem(KEY) || 'ar'; } catch (e) {}

    function t(ar, en) { return lang === 'ar' ? ar : en; }

    function apply(next) {
        lang = next === 'en' ? 'en' : 'ar';
        try { localStorage.setItem(KEY, lang); } catch (e) {}

        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

        // Text nodes
        document.querySelectorAll('[data-ar][data-en]').forEach(function (el) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') return;
            el.textContent = lang === 'ar' ? el.getAttribute('data-ar') : el.getAttribute('data-en');
        });

        // Placeholders
        document.querySelectorAll('[data-ar-placeholder][data-en-placeholder]').forEach(function (el) {
            el.setAttribute('placeholder', lang === 'ar' ? el.getAttribute('data-ar-placeholder') : el.getAttribute('data-en-placeholder'));
        });

        // Lang buttons state
        document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
            var on = btn.getAttribute('data-lang-btn') === lang;
            btn.classList.toggle('active', on);
            btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        });

        // Clear form errors/status language-dependent text
        document.querySelectorAll('.field-error').forEach(function (el) { el.textContent = ''; });
        var status = document.getElementById('form-status');
        if (status) status.textContent = '';

        document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
    }

    window.PageLang = { get: function () { return lang; }, t: t, set: apply };

    document.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-lang-btn]');
        if (!btn) return;
        apply(btn.getAttribute('data-lang-btn'));
    });

    apply(lang);
})();