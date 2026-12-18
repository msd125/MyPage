/* =========================================================
   MAIN — contact form (mailto, no fake sending),
   inquiry routing, copy email, experience filters, year
   ========================================================= */
(function () {
    function L(ar, en) {
        return window.PageLang ? window.PageLang.t(ar, en) : ar;
    }

    /* ---------- Footer year ---------- */
    document.querySelectorAll('[data-year]').forEach(function (el) {
        el.textContent = String(new Date().getFullYear());
    });

    /* ---------- Experience filters ---------- */
    var filterBtns = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
    var jobs = Array.prototype.slice.call(document.querySelectorAll('.job[data-sector]'));
    var filterStatus = document.getElementById('filter-status');

    if (filterBtns.length && jobs.length) {
        filterBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                var value = btn.getAttribute('data-filter');
                filterBtns.forEach(function (b) {
                    b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
                });
                var shown = 0;
                jobs.forEach(function (job) {
                    var show = value === 'all' || job.getAttribute('data-sector') === value;
                    job.hidden = !show;
                    if (show) {
                        job.classList.add('in');
                        shown++;
                    }
                });
                if (filterStatus) {
                    filterStatus.textContent = L('عدد الخبرات المعروضة: ' + shown, 'Showing ' + shown + ' roles');
                }
            });
        });
    }

    /* ---------- Contact form ---------- */
    var form = document.getElementById('contact-form');
    var status = document.getElementById('form-status');
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function field(name) { return form ? form.elements[name] : null; }
    function errorSlot(name) { return form ? form.querySelector('[data-error-for="' + name + '"]') : null; }

    function setError(name, msg) {
        var input = field(name);
        var slot = errorSlot(name);
        if (input) {
            if (msg) input.setAttribute('aria-invalid', 'true');
            else input.removeAttribute('aria-invalid');
        }
        if (slot) slot.textContent = msg || '';
    }

    function typeLabel(value) {
        var labels = {
            career: L('فرصة تنفيذية / وظيفية', 'Executive career opportunity'),
            consulting: L('استشارة تقنية', 'Technology consulting'),
            partnership: L('شراكة استراتيجية', 'Strategic partnership'),
            other: L('موضوع آخر', 'Other')
        };
        return labels[value] || value;
    }

    if (form) {
        var validate = function () {
            var v = {
                name: (field('name').value || '').trim(),
                email: (field('email').value || '').trim(),
                organization: (field('organization').value || '').trim(),
                type: field('type').value || 'other',
                message: (field('message').value || '').trim()
            };
            var ok = true;

            if (!v.name) { setError('name', L('يرجى إدخال الاسم', 'Please enter your name')); ok = false; }
            else setError('name', '');

            if (!v.email) { setError('email', L('يرجى إدخال البريد الإلكتروني', 'Please enter your email')); ok = false; }
            else if (!EMAIL_RE.test(v.email)) { setError('email', L('صيغة البريد الإلكتروني غير صحيحة', 'Please enter a valid email address')); ok = false; }
            else setError('email', '');

            if (!v.message) { setError('message', L('يرجى كتابة نص الرسالة', 'Please write your message')); ok = false; }
            else setError('message', '');

            return ok ? v : null;
        };

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            if (status) status.textContent = '';

            var data = validate();
            if (!data) {
                var invalid = form.querySelector('[aria-invalid="true"]');
                if (invalid) invalid.focus();
                return;
            }

            var label = typeLabel(data.type);
            var to = 'msaldossary.sa@gmail.com';
            var subject = label + ' — ' + data.name;
            var lines = [
                data.message,
                '',
                '—',
                L('الاسم', 'Name') + ': ' + data.name,
                L('البريد الإلكتروني', 'Email') + ': ' + data.email
            ];
            if (data.organization) lines.push(L('الجهة', 'Organization') + ': ' + data.organization);
            lines.push(L('نوع الاستفسار', 'Inquiry type') + ': ' + label);

            var mailto = 'mailto:' + to
                + '?subject=' + encodeURIComponent(subject)
                + '&body=' + encodeURIComponent(lines.join('\n'));

            if (status) {
                status.textContent = L(
                    'تم فتح برنامج البريد لديك برسالة جاهزة — أكمل الإرسال من هناك.',
                    'Your email app has opened with a pre-filled message — send it from there.'
                );
            }
            window.location.href = mailto;
        });

        form.addEventListener('input', function (e) {
            var name = e.target && e.target.name;
            if (name && e.target.getAttribute('aria-invalid') === 'true') setError(name, '');
        });

        form.addEventListener('change', function (e) {
            if (e.target && e.target.name === 'type') setError('type', '');
        });

        document.addEventListener('langchange', function () {
            ['name', 'email', 'message'].forEach(function (n) { setError(n, ''); });
            if (status) status.textContent = '';
        });
    }

    /* ---------- Inquiry cards → preselect form type ---------- */
    document.querySelectorAll('[data-inquiry]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            if (!form) return;
            var type = btn.getAttribute('data-inquiry');
            if (field('type')) field('type').value = type;

            form.classList.add('is-highlight');
            form.scrollIntoView({ behavior: (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ? 'auto' : 'smooth', block: 'center' });
            window.setTimeout(function () {
                if (field('name')) field('name').focus({ preventScroll: true });
            }, 450);
            window.setTimeout(function () { form.classList.remove('is-highlight'); }, 2600);
        });
    });

    /* ---------- Copy email ---------- */
    var copyStatus = document.getElementById('copy-status');
    document.querySelectorAll('[data-copy]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var text = btn.getAttribute('data-copy');
            function done(ok) {
                if (copyStatus) {
                    copyStatus.textContent = ok
                        ? L('تم نسخ البريد الإلكتروني: ' + text, 'Email copied: ' + text)
                        : L('تعذّر النسخ — البريد: ' + text, 'Copy failed — email: ' + text);
                }
                btn.classList.toggle('copied', ok);
                window.setTimeout(function () { btn.classList.remove('copied'); }, 1800);
            }
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
            } else {
                try {
                    var ta = document.createElement('textarea');
                    ta.value = text;
                    ta.setAttribute('readonly', '');
                    ta.style.position = 'absolute';
                    ta.style.opacity = '0';
                    document.body.appendChild(ta);
                    ta.select();
                    var ok = document.execCommand('copy');
                    document.body.removeChild(ta);
                    done(ok);
                } catch (e) { done(false); }
            }
        });
    });
})();
