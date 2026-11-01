// Basic client-side validation. There is no server, so nothing is sent.
document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("contact-form");
  var done = document.getElementById("form-done");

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
    form.hidden = true;
    done.hidden = false;
    done.querySelector("strong").textContent = form.elements.name.value.trim();
    done.focus();
  });
});
