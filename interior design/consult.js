/**
 * Consult modal – reset lead form when opened / closed
 */
(function () {
  "use strict";

  var modalEl = document.getElementById("consultModal");
  var form = document.getElementById("consultForm");
  if (!modalEl || !form) return;

  function resetConsultForm() {
    form.reset();
    form.querySelectorAll(".is-invalid").forEach(function (el) {
      el.classList.remove("is-invalid");
    });
    var phoneErr = form.querySelector("[data-phone-error]");
    if (phoneErr) {
      phoneErr.textContent = "";
      phoneErr.style.setProperty("display", "none", "important");
    }
  }

  document.querySelectorAll("[data-bs-target='#consultModal']").forEach(function (btn) {
    btn.addEventListener("click", resetConsultForm);
  });

  modalEl.addEventListener("hidden.bs.modal", resetConsultForm);
})();
