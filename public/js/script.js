(() => {
  'use strict';

  // Bootstrap Validation
  const forms = document.querySelectorAll('.needs-validation');

  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }

      form.classList.add('was-validated');
    }, false);
  });

  // ==========================
  // Airbnb Filter Scroll
  // ==========================

  const filters = document.getElementById("filters");
  const leftBtn = document.querySelector(".left");
  const rightBtn = document.querySelector(".right");

  if (filters && leftBtn && rightBtn) {

    leftBtn.addEventListener("click", () => {
      filters.scrollBy({
        left: -300,
        behavior: "smooth"
      });
    });

    rightBtn.addEventListener("click", () => {
      filters.scrollBy({
        left: 300,
        behavior: "smooth"
      });
    });

  }

})();