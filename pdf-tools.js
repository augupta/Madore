
// Madore Document Studio

const fileInput = document.getElementById("fileInput");
const fileInfo = document.getElementById("fileInfo");
const themeButton = document.getElementById("themeToggle");

// File selection and information
fileInput.addEventListener("change", function () {
  const file = this.files[0];

  if (!file) {
    fileInfo.textContent = "";
    return;
  }

  const sizeKB = (file.size / 1024).toFixed(2);
  const sizeMB = (file.size / (1024 * 1024)).toFixed(2);

  fileInfo.textContent =
    `Selected: ${file.name} | ${sizeKB} KB | ${sizeMB} MB`;
});

// Dark and light theme
if (localStorage.getItem("madore-theme") === "dark") {
  document.body.classList.add("dark");
  themeButton.textContent = "☀️";
}

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");

  themeButton.textContent = isDark ? "☀️" : "🌙";

  localStorage.setItem(
    "madore-theme",
    isDark ? "dark" : "light"
  );
});
