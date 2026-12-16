(() => {
  "use strict";

  const forms = document.querySelectorAll(".needs-validation");

  Array.from(forms).forEach((form) => {
    form.addEventListener(
      "submit",
      (event) => {
        if (!form.checkValidity()) {
          event.preventDefault();
          event.stopPropagation();
        }

        form.classList.add("was-validated");
      },
      false,
    );
  });
})();

const themeBtn = document.getElementById("themeBtn");
if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    themeBtn.textContent = document.body.classList.contains("dark-mode")
      ? "Light ☀️"
      : "Dark 🌙";
  });
}

/* ==========================================
   HEART / WISHLIST
========================================== */

document.querySelectorAll(".heart-button").forEach((heart) => {
  heart.addEventListener("click", (event) => {
    // Card click ko prevent karo
    event.stopPropagation();

    heart.classList.toggle("liked");

    if (heart.classList.contains("liked")) {
      heart.textContent = "♥";
    } else {
      heart.textContent = "♡";
    }
  });
});



// Tax Switch
let taxSwitch = document.getElementById("switchCheckDefault");
  taxSwitch.addEventListener("click", () => {
    let taxInfo = document.getElementsByClassName("tax-info");
    for (info of taxInfo) {
      if (info.style.display != "inline") {
        info.style.display = "inline";
      } else {
        info.style.display = "none";
      }
    }
  });