const form = document.querySelector("form");
const inputs = document.querySelectorAll("input");
const confirmBtn = document.querySelector(".confirm");


form.addEventListener("focusout", (e) => {
  const input = e.target;
  handleInputError(input);
});

confirmBtn.addEventListener("click", (e) => {
  e.preventDefault();
  inputs.forEach(input => { handleInputError(input); });
});

const checkPassword = (password) => {
  const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[-_*,?.;:/!$^¨']).{8,}$/;
  return passwordRegex.test(password);
};

const match = (password, confirm) => {
  return password === confirm;
};

const handleInputError = (input) => {
  const emailRegex = /^[a-zA-Z][a-zA-Z0-9]+([._]\w+)?@[a-z]+\.[a-z]{2,}$/;
  const postalCodePattern = /[0-9]{3,}/;
  const errorElement = input.nextElementSibling;
  let errorText;
  if(input.type) {
    if(input.type === "email" && !input.value.match(emailRegex)) {
      errorElement.textContent = "Please provide a valid email";
    } else if(input.name === "postalCode" && !postalCodePattern.test(input.value)) {
      errorText = "Postal Code should be number with 3 digits minimum length";
      errorElement.textContent = errorText;
      input.setCustomValidity(errorText);
    } else if(input.name === "password" && !checkPassword(input.value)) {
      errorText = "Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character (*?!;:./$^¨').";
      errorElement.textContent = errorText;
      input.setCustomValidity(errorText);
    } else if(input.name === "confirmPassword" && !match(input.closest("div").previousElementSibling.querySelector("#password").value, input.value)) {
      errorText = "Doesn't match the password";
      errorElement.textContent = errorText;
      input.setCustomValidity("error");
    } else if(input.value.trim() === "") {
      errorText = "Please fill the blank";
      errorElement.textContent = errorText;
      input.setCustomValidity("error");
    } else {
      errorElement.textContent = "";
      input.setCustomValidity("");
    }
  }
};