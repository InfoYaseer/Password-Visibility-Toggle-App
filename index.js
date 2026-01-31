const eyeicon = document.getElementById("eyeicon");
const password = document.getElementById("password");
const toggleBtn = document.getElementById("toggleBtn");

toggleBtn.addEventListener("click", () => {
  const isHidden = password.type === "password";

  password.type = isHidden ? "text" : "password";
  eyeicon.src = isHidden ? "images/eye-open.png" : "images/eye-close.png";
  toggleBtn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
});
