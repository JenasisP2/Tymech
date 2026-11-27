/* TYMECH Heating & Cooling site script. No build step, no dependencies. */
(function () {
  'use strict';

  // ---- Settings ---------------------------------------------------------
  // Paste the Web3Forms access key here to send requests to Tyler's email.
  // Leave it empty and the form shows its success screen without sending.
  var WEB3FORMS_KEY = '';
  // Dashed "Launch note" boxes for Tyler's review. Set to false before launch.
  var SHOW_LAUNCH_NOTES = true;
  var PHONE_DISPLAY = '(845) 557-7845';
  // -----------------------------------------------------------------------

  var SITE = 'TYMECH Heating & Cooling';
  var HOME_TITLE = SITE + ' · Middletown, NY';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  // Launch notes
  $$('[data-launch-note]').forEach(function (el) {
    if (!SHOW_LAUNCH_NOTES) el.hidden = true;
  });
  $('#sent-note').hidden = true;

  // ---- Routing (hash based, works on any static host) -------------------
  var firstRender = true;
  function currentView() {
    var name = (location.hash || '').replace('#', '');
    return name && $('[data-view="' + name + '"]') ? name : 'home';
  }

  function render() {
    var view = currentView();
    var viewEl = $('[data-view="' + view + '"]');
    var navKey = viewEl.getAttribute('data-nav-parent') || view;
    $$('[data-view]').forEach(function (el) { el.hidden = el !== viewEl; });
    $$('[data-nav]').forEach(function (a) {
      if (a.getAttribute('data-nav') === navKey) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    var t = viewEl.getAttribute('data-title');
    document.title = t ? t + ' · ' + SITE : HOME_TITLE;
    if (view === 'request') resetSentState();
    if (!firstRender) {
      window.scrollTo(0, 0);
      var target = $('[data-view="' + view + '"]');
      if (target) target.focus({ preventScroll: true });
    }
    firstRender = false;
  }

  window.addEventListener('hashchange', render);

  // Links that pre-pick a problem on the request form
  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('[data-problem]');
    if (!link) return;
    setProblem(link.getAttribute('data-problem'));
  });

  // ---- Request form -----------------------------------------------------
  var form = $('#request-form');
  var sent = $('#sent');
  var submitBtn = $('#submit-btn');

  function setProblem(value) {
    $$('input[name="problem"]', form).forEach(function (r) { r.checked = r.value === value; });
    setError('problem', '');
  }

  function setError(field, msg) {
    var el = $('#err-' + field);
    if (el) el.textContent = msg;
    var input = field === 'problem' ? null : $('#f-' + field);
    if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }

  function resetSentState() {
    if (!sent.hidden) {
      sent.hidden = true;
      form.hidden = false;
    }
  }

  ['name', 'phone', 'zip'].forEach(function (f) {
    $('#f-' + f).addEventListener('input', function () { setError(f, ''); });
  });
  $$('input[name="problem"]', form).forEach(function (r) {
    r.addEventListener('change', function () { setError('problem', ''); });
  });

  function validate(data) {
    var errors = {};
    if (!data.problem) errors.problem = 'Pick one';
    if (!data.name) errors.name = 'Add your name';
    if (data.phone.replace(/\D/g, '').length < 10) errors.phone = 'Enter a 10-digit phone number';
    if (!/^\d{5}$/.test(data.zip)) errors.zip = 'Enter a 5-digit zip';
    return errors;
  }

  var toastTimer;
  function showToast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 4000);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var checked = $('input[name="problem"]:checked', form);
    var data = {
      problem: checked ? checked.value : '',
      name: $('#f-name').value.trim(),
      phone: $('#f-phone').value.trim(),
      zip: $('#f-zip').value.trim()
    };
    var errors = validate(data);
    ['problem', 'name', 'phone', 'zip'].forEach(function (f) { setError(f, errors[f] || ''); });
    var firstBad = ['problem', 'name', 'phone', 'zip'].filter(function (f) { return errors[f]; })[0];
    if (firstBad) {
      var focusEl = firstBad === 'problem' ? $('input[name="problem"]', form) : $('#f-' + firstBad);
      if (focusEl) focusEl.focus();
      return;
    }
    if ($('#f-botcheck').checked) return;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    var send = WEB3FORMS_KEY
      ? fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: 'New request: ' + data.problem + ' (' + data.zip + ')',
            from_name: 'TYMECH website',
            name: data.name, phone: data.phone, zip: data.zip, problem: data.problem
          })
        }).then(function (r) { if (!r.ok) throw new Error('send failed'); })
      : new Promise(function (resolve) { setTimeout(resolve, 600); });

    send.then(function () {
      $('#sent-msg').textContent = 'Thanks, ' + data.name + ". He'll reach you at " + data.phone + ". If it can't wait, call now.";
      $('#sent-note').hidden = !(SHOW_LAUNCH_NOTES && !WEB3FORMS_KEY);
      form.reset();
      form.hidden = true;
      sent.hidden = false;
      sent.setAttribute('tabindex', '-1');
      sent.focus();
    }).catch(function () {
      showToast('Could not send. Please call ' + PHONE_DISPLAY + '.');
    }).then(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send to Tyler';
    });
  });

  render();
})();
