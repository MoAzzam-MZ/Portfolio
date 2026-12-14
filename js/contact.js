// Contact form: client-side validation, then the message is sent through
// Formspree (https://formspree.io), which forwards it to the site owner's email.
//
// SETUP (one time): create a free form at formspree.io, then replace
// YOUR_FORM_ID below with your form's ID, e.g. "https://formspree.io/f/abcdwxyz".
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xnpvvvln";

document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("contact-form");
  var done = document.getElementById("form-done");
  var errorBox = document.getElementById("form-error");
  var submitBtn = form.querySelector('button[type="submit"]');
  var submitLabel = submitBtn.textContent;

  var rules = {
    name:    { test: function (v) { return v.trim().length >= 2; },  msg: "Enter your name (at least 2 characters)." },
    email:   { test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); }, msg: "Enter a valid email, like name@example.com." },
    message: { test: function (v) { return v.trim().length >= 10; }, msg: "Write at least 10 characters." }
  };

  function check(field) {
    var input = form.elements[field];
    var err = document.getElementById(field + "-error");
    var ok = rules[field].test(input.value);
    input.setAttribute("aria-invalid", String(!ok));
    err.textContent = ok ? "" : rules[field].msg;
    return ok;
  }

  Object.keys(rules).forEach(function (f) {
    form.elements[f].addEventListener("blur", function () { check(f); });
    form.elements[f].addEventListener("input", function () {
      if (form.elements[f].getAttribute("aria-invalid") === "true") check(f);
    });
  });

  function showError(text) {
    errorBox.querySelector("p").textContent = text;
    errorBox.hidden = false;
  }

  function setSending(sending) {
    submitBtn.disabled = sending;
    submitBtn.textContent = sending ? "Sending..." : submitLabel;
    form.setAttribute("aria-busy", String(sending));
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var results = Object.keys(rules).map(check);
    if (results.indexOf(false) !== -1) {
      var firstBad = Object.keys(rules).find(function (f) {
        return form.elements[f].getAttribute("aria-invalid") === "true";
      });
      form.elements[firstBad].focus();
      return;
    }

    errorBox.hidden = true;

    if (FORMSPREE_ENDPOINT.indexOf("YOUR_FORM_ID") !== -1) {
      showError("This form is not configured yet, so your message was not sent. " +
        "Please reach me on GitHub instead: MoAzzam-MZ or MohamedAzzam-CS.");
      return;
    }

    var name = form.elements.name.value.trim();
    setSending(true);

    fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        name: name,
        email: form.elements.email.value.trim(),
        message: form.elements.message.value.trim(),
        _subject: "New message from your portfolio — " + name
      })
    }).then(function (response) {
      if (!response.ok) throw new Error("Formspree returned " + response.status);
      form.hidden = true;
      done.hidden = false;
      done.querySelector("strong").textContent = name;
      done.focus();
    }).catch(function () {
      setSending(false);
      showError("Something went wrong and your message was not sent. " +
        "Please try again, or reach me on GitHub: MoAzzam-MZ or MohamedAzzam-CS.");
    });
  });
});
