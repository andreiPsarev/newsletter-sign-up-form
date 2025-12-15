const form = document.getElementById("newsletterForm");
const emailInput = document.getElementById("email");
const errorMessage = document.getElementById("error");
const successMessage = document.getElementById("successMessage");
const userEmail = document.getElementById("userEmail");
const dismissBtn = document.getElementById("dismissButton");
const content = document.querySelector(".content");
const img = document.getElementById("image-sign-up");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(emailInput.value)) {
    errorMessage.style.display = "block";
    emailInput.classList.add("input-error");
  } else {
    errorMessage.style.display = "none";
    emailInput.classList.remove("input-error");

    // Показываем success message
    userEmail.textContent = emailInput.value;
    content.style.display = "none";
    img.style.display = "none";
    successMessage.style.display = "block";
  }
});

// При нажатии Dismiss возвращаем форму
dismissBtn.addEventListener("click", () => {
  successMessage.style.display = "none";
  content.style.display = "block";
  img.style.display = "block";
  emailInput.value = ""; // очищаем поле
});
