function renderAuthSection() {
  const user = getLoggedInUser();
  const authDiv = document.getElementById("authSection");

  if (!authDiv) return;

  authDiv.innerHTML = user
    ? `
      <span class="text-white me-3">Hi, ${user.name}</span>
      <button class="btn btn-sm btn-outline-light" onclick="handleLogout()">Logout</button>
    `
    : `
      <button class="btn btn-sm btn-outline-light me-2" data-bs-toggle="modal" data-bs-target="#loginModal">Login</button>
      <button class="btn btn-sm btn-light" data-bs-toggle="modal" data-bs-target="#signupModal">Sign Up</button>
    `;
}

function handleLogin() {
  const username = document.getElementById("loginUsername").value;
  const password = document.getElementById("loginPassword").value;

  if (!login(username, password)) {
    alert("Invalid credentials");
    return;
  }

  location.reload();
}

function handleSignup() {
  const name = document.getElementById("signupName").value;
  const username = document.getElementById("signupUsername").value;
  const password = document.getElementById("signupPassword").value;

  if (!signup(name, username, password)) {
    alert("Signup failed (username may exist)");
    return;
  }

  location.reload();
}

function handleLogout() {
  logout();
  location.reload();
}
