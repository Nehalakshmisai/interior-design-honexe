/**
 * Honexe – lead form
 * Visitor only sees a thank-you alert.
 * Details are posted to the backend, which notifies the studio WhatsApp.
 */
(function () {
  "use strict";

  var ENDPOINT = window.HONEXE_LEAD_ENDPOINT || "http://localhost:3789/api/lead";

  function val(form, name) {
    var el = form.elements.namedItem(name);
    if (!el) return "";
    return (el.value || "").trim();
  }

  function clearErrors(form) {
    form.querySelectorAll(".is-invalid").forEach(function (el) {
      el.classList.remove("is-invalid");
    });
    var phoneErr = form.querySelector("[data-phone-error]");
    if (phoneErr) {
      phoneErr.textContent = "";
      phoneErr.style.setProperty("display", "none", "important");
    }
  }

  function setPhoneError(form, message) {
    var group = form.querySelector("[data-phone-group]");
    var phoneErr = form.querySelector("[data-phone-error]");
    if (group) group.classList.add("is-invalid");
    if (phoneErr) {
      phoneErr.textContent = message;
      phoneErr.style.setProperty("display", "block", "important");
    }
  }

  function validate(form) {
    clearErrors(form);
    var ok = true;
    var name = form.elements.namedItem("fullName");
    var phone = form.elements.namedItem("phone");
    var needs = form.elements.namedItem("designNeeds");

    if (!name || name.value.trim().length < 2) {
      if (name) name.classList.add("is-invalid");
      ok = false;
    }

    var p = phone ? phone.value.trim() : "";
    if (!/^[6-9]\d{9}$/.test(p)) {
      setPhoneError(
        form,
        p.length === 0
          ? "Please enter your phone number."
          : "Enter a valid 10-digit Indian mobile number."
      );
      ok = false;
    }

    if (!needs || needs.value.trim().length < 3) {
      if (needs) needs.classList.add("is-invalid");
      ok = false;
    }

    return ok;
  }

  function sendToOwner(form) {
    var payload = {
      fullName: val(form, "fullName"),
      phone: val(form, "phone"),
      designNeeds: val(form, "designNeeds"),
      source: form.id || "lead-form",
      page: window.location.href,
    };

    return fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  }

  function bindForm(form) {
    var phone = form.elements.namedItem("phone");
    if (phone) {
      phone.addEventListener("input", function () {
        this.value = this.value.replace(/\D/g, "").slice(0, 10);
        var group = form.querySelector("[data-phone-group]");
        if (group) group.classList.remove("is-invalid");
        var phoneErr = form.querySelector("[data-phone-error]");
        if (phoneErr) {
          phoneErr.textContent = "";
          phoneErr.style.setProperty("display", "none", "important");
        }
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate(form)) return;

      var btn = form.querySelector('[type="submit"]');
      if (btn) {
        btn.disabled = true;
        btn.dataset.originalText = btn.textContent;
        btn.textContent = "Submitting…";
      }

      if (window.HonexeLoader) {
        window.HonexeLoader.show("Submitting…");
      }

      sendToOwner(form)
        .catch(function () {
          /* Alert still shown; check that lead-server is running */
        })
        .finally(function () {
          form.reset();
          if (btn) {
            btn.disabled = false;
            btn.textContent = btn.dataset.originalText || "SUBMIT";
          }
          if (window.HonexeLoader) {
            window.HonexeLoader.hide();
          }
          alert("Thanks for submitting!");
        });
    });

    form.addEventListener("input", function (e) {
      if (e.target.classList.contains("is-invalid") && e.target.value.trim()) {
        e.target.classList.remove("is-invalid");
      }
    });
  }

  document.querySelectorAll("[data-lead-form]").forEach(bindForm);
})();
