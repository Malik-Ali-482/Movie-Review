document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("contactName").value.trim();
  const email = document.getElementById("contactEmail").value.trim();
  const message = document.getElementById("contactMessage").value.trim();
  const status = document.getElementById("contactStatus");

  if (!name || !email || !message) {
    status.textContent = "All fields are required.";
    status.className = "text-danger";
    return;
  }

  status.textContent = "Thank you! Your message has been submitted.";
  status.className = "text-success";

  e.target.reset();
});
