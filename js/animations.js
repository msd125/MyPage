// =========================================================
// ANIMATIONS — reveal on scroll + counters (accurate, one-shot)
// =========================================================
(function () {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---- Reveal ---- */
    var revealEls = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
    if (reduce || !('IntersectionObserver' in window)) {
        revealEls.forEach(function (el) { el.classList.add('in'); });
    } else {
        var ro = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (en) {
                if (en.isIntersecting) {
                    en.target.classList.add('in');
                    obs.unobserve(en.target);
                }
            });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
        revealEls.forEach(function (el) { ro.observe(el); });
    }

    /* ---- Counters ---- */
    var counters = Array.prototype.slice.call(document.querySelectorAll('[data-count]'));

    function runCounter(el) {
        var target = parseInt(el.getAttribute('data-count'), 10);
        if (isNaN(target)) return;
        if (reduce) { el.textContent = String(target); return; }

        var duration = 1100;
        var start = null;
        function step(ts) {
            if (start === null) start = ts;
            var p = Math.min((ts - start) / duration, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            el.textContent = String(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(step);
            else el.textContent = String(target);
        }
        requestAnimationFrame(step);
    }

    if (reduce || !('IntersectionObserver' in window)) {
        counters.forEach(function (el) { el.textContent = el.getAttribute('data-count'); });
    } else {
        var co = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (en) {
                if (en.isIntersecting) {
                    runCounter(en.target);
                    obs.unobserve(en.target);
                }
            });
        }, { threshold: 0.4 });
        counters.forEach(function (el) { el.textContent = '0'; co.observe(el); });
    }
})();