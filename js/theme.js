/* =========================================================
   THEME — dark / light with persistence and localized labels
   ========================================================= */
(function () {
    var KEY = 'myPage-theme';
    var root = document.documentElement;
    var meta = document.querySelector('meta[name="theme-color"]');

    function isEnglish() {
        return (root.lang || 'ar').indexOf('en') === 0;
    }

    function toggleLabel(theme) {
        if (isEnglish()) {
            return theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
        }
        return theme === 'dark' ? 'التبديل إلى المظهر الفاتح' : 'التبديل إلى المظهر الداكن';
    }

    function syncUi(theme) {
        if (meta) meta.setAttribute('content', theme === 'dark' ? '#070c16' : '#f5f3ed');
        document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
            btn.setAttribute('aria-label', toggleLabel(theme));
            btn.setAttribute('title', toggleLabel(theme));
        });
    }

    function apply(theme, persist) {
        root.setAttribute('data-theme', theme);
        if (persist) {
            try { localStorage.setItem(KEY, theme); } catch (e) { /* storage unavailable */ }
        }
        syncUi(theme);
    }

    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) { /* storage unavailable */ }
    var prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    apply(saved || (prefersLight ? 'light' : 'dark'), false);

    document.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-theme-toggle]');
        if (!btn) return;
        apply(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
    });

    document.addEventListener('langchange', function () {
        syncUi(root.getAttribute('data-theme') || 'dark');
    });
})();
