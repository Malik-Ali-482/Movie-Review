function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  const themeIcon = document.querySelector('.btn-outline-light i');
  if (themeIcon) {
    themeIcon.className = theme === "dark" ? "fa fa-sun" : "fa fa-moon";
  }
  localStorage.setItem("theme", theme);
}

function toggleTheme() {
  const currentTheme = localStorage.getItem("theme") || "light";
  applyTheme(currentTheme === "light" ? "dark" : "light");
}

function loadTheme() {
  const savedTheme = localStorage.getItem("theme") || "light";
  applyTheme(savedTheme);
}
