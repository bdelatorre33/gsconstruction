// ---------------------------------------------------------------
// SETUP: paste your form endpoint between the quotes.
// Works with a Google Apps Script web app URL, a Make/Power Automate
// webhook URL, or any service that accepts a form POST.
// Leave it empty and the form will tell visitors to call instead.
// ---------------------------------------------------------------
const FORM_ENDPOINT = '';

// Gallery filter
document.querySelectorAll('.pill[data-filter]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var f = btn.dataset.filter;
    document.querySelectorAll('.pill[data-filter]').forEach(function (b) {
      b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
    });
    document.querySelectorAll('.gallery figure').forEach(function (fig) {
      fig.hidden = !(f === 'All' || fig.dataset.cat === f);
    });
  });
});

// Footer year
var y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();

// Estimate form
var form = document.getElementById('estimate-form');
var statusBox = document.getElementById('form-status');

function showStatus(msg, ok) {
  statusBox.textContent = msg;
  statusBox.className = 'form-status ' + (ok ? 'ok' : 'err');
  statusBox.hidden = false;
}

form.addEventListener('submit', function (e) {
  e.preventDefault();

  // Bots fill the hidden field; quietly pretend it worked.
  if (form.company.value) { form.reset(); showStatus("Thanks! We'll be in touch soon.", true); return; }

  var missing = [];
  ['name', 'phone'].forEach(function (n) {
    var el = form[n];
    var bad = !el.value.trim();
    el.setAttribute('aria-invalid', bad ? 'true' : 'false');
    if (bad) missing.push(el);
  });
  if (missing.length) { showStatus('Please add your name and phone number.', false); missing[0].focus(); return; }

  if (!FORM_ENDPOINT) { showStatus('Online requests are not set up yet. Please call us for a free estimate.', false); return; }

  var data = new URLSearchParams();
  ['name', 'phone', 'email', 'service', 'property', 'message'].forEach(function (n) { data.append(n, form[n].value.trim()); });
  data.append('page', location.href);
  data.append('submitted', new Date().toISOString());

  var btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;

  // no-cors: a "simple" POST that works with Apps Script and most webhooks.
  // The response can't be read, so any network-level success counts as sent.
  fetch(FORM_ENDPOINT, { method: 'POST', mode: 'no-cors', body: data })
    .then(function () {
      form.reset();
      showStatus("Thanks! We got your request and will be in touch soon.", true);
    })
    .catch(function () {
      showStatus('Something went wrong sending that. Please call us instead.', false);
    })
    .finally(function () { btn.disabled = false; });
});
