const loginForm = document.getElementById("login-form");
const workspace = document.getElementById("workspace");

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(loginForm);
  const employeeId = formData.get("employeeId");

  if (!employeeId) {
    return;
  }

  workspace.classList.remove("hidden");
  workspace.scrollIntoView({ behavior: "smooth", block: "start" });

  const welcomeHeading = workspace.querySelector("h2");
  welcomeHeading.textContent = `Welcome, ${employeeId}! Your ClickUp-style hub is ready.`;
});
