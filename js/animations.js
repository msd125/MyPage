/* =========================================================
   ANIMATIONS — reveal on scroll + one-shot counters
   Respects prefers-reduced-motion and degrades gracefully.
   ========================================================= */
(function () {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Reveal ---------- */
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
        }, { rootMargin: '0px 0px -7% 0px', threshold: 0.04 });
        revealEls.forEach(function (el) { ro.observe(el); });
    }

    /* ---------- Counters ---------- */
    var counters = Array.prototype.slice.call(document.querySelectorAll('[data-count]'));

    function format(n) {
        try { return Number(n).toLocaleString('en-US'); } catch (e) { return String(n); }
    }

    function runCounter(el) {
        var target = parseInt(el.getAttribute('data-count'), 10);
        if (isNaN(target)) return;
        if (reduce) { el.textContent = format(target); return; }

        var duration = 1200;
        var start = null;
        function step(ts) {
            if (start === null) start = ts;
            var p = Math.min((ts - start) / duration, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            el.textContent = format(Math.round(target * eased));
            if (p < 1) window.requestAnimationFrame(step);
            else el.textContent = format(target);
        }
        window.requestAnimationFrame(step);
    }

    if (reduce || !('IntersectionObserver' in window)) {
        counters.forEach(function (el) { el.textContent = format(el.getAttribute('data-count')); });
    } else {
        var co = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (en) {
                if (en.isIntersecting) {
                    runCounter(en.target);
                    obs.unobserve(en.target);
                }
            });
        }, { threshold: 0.35 });
        counters.forEach(function (el) { el.textContent = '0'; co.observe(el); });
    }
})();
