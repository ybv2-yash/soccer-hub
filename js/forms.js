/* DEVELOPER: Yash Valand, IS117-003, Fall 2026 */
// Shows Bootstrap validation messages and a thank-you message (no database needed).
(function () {
  var form = document.getElementById("siteForm");
  var thanks = document.getElementById("formThanks");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (form.checkValidity()) {
      thanks.classList.remove("d-none");
      form.reset();
      form.classList.remove("was-validated");
      thanks.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      form.classList.add("was-validated");
    }
  });
})();
