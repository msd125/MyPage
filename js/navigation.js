// =========================================================
// NAVIGATION — scrolled state, mobile drawer, active link, back-to-top
// =========================================================
(function () {
    var nav = document.getElementById('nav');
    var drawer = document.getElementById('drawer');
    var overlay = document.querySelector('.drawer-overlay');
    var openBtn = document.querySelector('[data-menu-open]');
    var toTop = document.getElementById('to-top');

    /* ---- Mobile drawer ---- */
    function setDrawer(open) {
        if (!drawer) return;
        drawer.classList.toggle('open', open);
        drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
        if (overlay) {
            overlay.hidden = false;
            overlay.classList.toggle('open', open);
            if (!open) setTimeout(function () { if (!drawer.classList.contains('open')) overlay.hidden = true; }, 260);
        }
        if (openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        document.body.style.overflow = open ? 'hidden' : '';
    }

    document.addEventListener('click', function (e) {
        if (e.target.closest('[data-menu-open]')) { setDrawer(true); return; }
        if (e.target.closest('[data-menu-close]')) { setDrawer(false); return; }
        if (e.target.closest('.drawer-links a')) { setDrawer(false); return; }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && drawer && drawer.classList.contains('open')) setDrawer(false);
    });

    /* ---- Scrolled nav + back to top ---- */
    function onScroll() {
        var y = window.scrollY || window.pageYOffset;
        if (nav) nav.classList.toggle('scrolled', y > 8);
        if (toTop) toTop.classList.toggle('show', y > 420);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (toTop) {
        toTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        });
    }

    /* ---- Active section highlighting ---- */
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));
    var sections = links
        .map(function (a) { return document.querySelector(a.getAttribute('href')); })
        .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
        var visible = new Map();
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) { visible.set(en.target.id, en.isIntersecting ? en.intersectionRatio : 0); });
            var bestId = null, bestRatio = 0;
            visible.forEach(function (ratio, id) { if (ratio > bestRatio) { bestRatio = ratio; bestId = id; } });
            links.forEach(function (a) {
                var on = bestId && a.getAttribute('href') === '#' + bestId;
                a.classList.toggle('active', !!on);
                if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
            });
        }, { rootMargin: '-30% 0px -55% 0px', threshold: [0, .1, .25, .5, .75, 1] });
        sections.forEach(function (s) { io.observe(s); });
    }
})();