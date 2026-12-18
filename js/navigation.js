/* =========================================================
   NAVIGATION — scrolled nav, mobile drawer, scroll spy,
   scroll progress bar, back-to-top
   ========================================================= */
(function () {
    var root = document.documentElement;
    var nav = document.getElementById('nav');
    var drawer = document.getElementById('drawer');
    var overlay = document.querySelector('.drawer-overlay');
    var openBtn = document.querySelector('[data-menu-open]');
    var toTop = document.getElementById('to-top');
    var progress = document.getElementById('progress-bar');
    var lastFocus = null;

    /* ---------- Mobile drawer ---------- */
    function setDrawer(open) {
        if (!drawer) return;
        drawer.classList.toggle('open', open);
        drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
        if (openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        document.body.style.overflow = open ? 'hidden' : '';

        if (overlay) {
            overlay.hidden = !open;
            if (open) {
                // force reflow so the opacity transition plays
                void overlay.offsetWidth;
                overlay.classList.add('open');
            } else {
                overlay.classList.remove('open');
            }
        }

        if (open) {
            lastFocus = document.activeElement;
            var first = drawer.querySelector('[data-menu-close], a[href], button');
            if (first) first.focus();
        } else if (lastFocus && typeof lastFocus.focus === 'function') {
            lastFocus.focus();
            lastFocus = null;
        }
    }

    document.addEventListener('click', function (e) {
        if (e.target.closest('[data-menu-open]')) { setDrawer(true); return; }
        if (e.target.closest('[data-menu-close]')) { setDrawer(false); return; }
        if (e.target.closest('.drawer-links a, .drawer-foot a')) { setDrawer(false); }
    });

    document.addEventListener('keydown', function (e) {
        if (!drawer || !drawer.classList.contains('open')) return;

        if (e.key === 'Escape') { setDrawer(false); return; }

        if (e.key === 'Tab') {
            var focusables = drawer.querySelectorAll('a[href], button:not([disabled])');
            if (!focusables.length) return;
            var first = focusables[0];
            var last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
    });

    /* ---------- Scroll handling ---------- */
    var ticking = false;
    function measure() {
        var y = window.scrollY || window.pageYOffset || 0;
        var doc = document.documentElement;
        var max = Math.max(1, doc.scrollHeight - window.innerHeight);

        if (nav) nav.classList.toggle('scrolled', y > 8);
        if (toTop) toTop.classList.toggle('show', y > 480);
        if (progress) progress.style.width = Math.min(100, (y / max) * 100) + '%';
        updateSpy(y);
        ticking = false;
    }
    function onScroll() {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(measure);
        }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    if (toTop) {
        toTop.addEventListener('click', function () {
            var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
        });
    }

    /* ---------- Scroll spy: primary nav + case-study TOC ---------- */
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href*="#"]'));
    var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.cs-toc a[href^="#"]'));

    function sectionFor(link) {
        var href = link.getAttribute('href') || '';
        var hash = href.indexOf('#') > -1 ? href.slice(href.indexOf('#') + 1) : '';
        return hash ? document.getElementById(hash) : null;
    }

    var navTargets = navLinks.map(function (a) { return { link: a, section: sectionFor(a) }; }).filter(function (x) { return x.section; });
    var tocTargets = tocLinks.map(function (a) { return { link: a, section: sectionFor(a) }; }).filter(function (x) { return x.section; });

    function mark(targets, current) {
        targets.forEach(function (t) {
            var on = current && t.section === current;
            t.link.classList.toggle('active', !!on);
            if (on) t.link.setAttribute('aria-current', 'true');
            else if (t.link.getAttribute('aria-current') === 'true') t.link.removeAttribute('aria-current');
        });
    }

    function updateSpy(y) {
        if (!navTargets.length && !tocTargets.length) return;
        var navH = parseInt(getComputedStyle(root).getPropertyValue('--nav-h'), 10) || 72;
        var marker = y + navH + Math.min(200, window.innerHeight * 0.3);
        var atBottom = (window.innerHeight + y) >= (root.scrollHeight - 4);

        var current = null;
        for (var i = 0; i < navTargets.length; i++) {
            if (navTargets[i].section.offsetTop <= marker) current = navTargets[i].section;
        }
        if (atBottom && navTargets.length) current = navTargets[navTargets.length - 1].section;
        mark(navTargets, current);

        if (tocTargets.length) {
            var tocMarker = y + navH + 120;
            var tocCurrent = null;
            for (var j = 0; j < tocTargets.length; j++) {
                if (tocTargets[j].section.offsetTop <= tocMarker) tocCurrent = tocTargets[j].section;
            }
            if (atBottom) tocCurrent = tocTargets[tocTargets.length - 1].section;
            mark(tocTargets, tocCurrent);
        }
    }

    measure();
})();
