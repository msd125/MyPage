// =========================================================
// MAIN — contact form (validated, opens the visitor's email app)
// =========================================================
(function () {
    var form = document.getElementById('contact-form');
    if (!form) return;

    var status = document.getElementById('form-status');
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function L(ar, en) {
        return window.PageLang ? window.PageLang.t(ar, en) : ar;
    }

    function fieldEl(name) { return form.elements[name]; }
    function errorEl(name) { return form.querySelector('[data-error-for="' + name + '"]'); }

    function setError(name, msg) {
        var input = fieldEl(name);
        var slot = errorEl(name);
        if (msg) {
            if (input) input.setAttribute('aria-invalid', 'true');
            if (slot) slot.textContent = msg;
        } else {
            if (input) input.removeAttribute('aria-invalid');
            if (slot) slot.textContent = '';
        }
    }

    function validate() {
        var ok = true;
        var v = {
            name: (fieldEl('name').value || '').trim(),
            email: (fieldEl('email').value || '').trim(),
            subject: (fieldEl('subject').value || '').trim(),
            message: (fieldEl('message').value || '').trim()
        };

        if (!v.name) { setError('name', L('يرجى إدخال الاسم', 'Please enter your name')); ok = false; }
        else setError('name', '');

        if (!v.email) { setError('email', L('يرجى إدخال البريد الإلكتروني', 'Please enter your email')); ok = false; }
        else if (!EMAIL_RE.test(v.email)) { setError('email', L('صيغة البريد الإلكتروني غير صحيحة', 'Invalid email address')); ok = false; }
        else setError('email', '');

        if (!v.subject) { setError('subject', L('يرجى إدخال الموضوع', 'Please enter a subject')); ok = false; }
        else setError('subject', '');

        if (!v.message) { setError('message', L('يرجى كتابة الرسالة', 'Please write a message')); ok = false; }
        else setError('message', '');

        return ok ? v : null;
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (status) status.textContent = '';

        var data = validate();
        if (!data) {
            var firstInvalid = form.querySelector('[aria-invalid="true"]');
            if (firstInvalid) firstInvalid.focus();
            return;
        }

        var to = 'msaldossary.sa@gmail.com';
        var subject = data.subject;
        var body = data.message + '\n\n—\n' + data.name + '\n' + data.email;
        var mailto = 'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

        if (status) {
            status.textContent = L(
                'تم فتح برنامج البريد لديك برسالة جاهزة — أكمل الإرسال من هناك.',
                'Your email app has opened with a pre-filled message — send it from there.'
            );
        }
        window.location.href = mailto;
    });

    // Clear a field error once the visitor edits it
    form.addEventListener('input', function (e) {
        var name = e.target && e.target.name;
        if (!name) return;
        if (e.target.getAttribute('aria-invalid') === 'true') setError(name, '');
    });

    // Re-validation language: clear stale messages when language changes
    document.addEventListener('langchange', function () {
        ['name', 'email', 'subject', 'message'].forEach(function (n) { setError(n, ''); });
    });
})();