function login(username, password) {
  const user = users.find(
    u => u.username === username && u.password === password
  );
  if (!user) return false;

  localStorage.setItem("loggedInUser", JSON.stringify(user));
  return true;
}

function logout() {
  localStorage.removeItem("loggedInUser");
}

function getLoggedInUser() {
  return JSON.parse(localStorage.getItem("loggedInUser"));
}

function signup(name, username, password) {
  if (!name || !username || !password) return false;

  let storedUsers = JSON.parse(localStorage.getItem("users")) || users;

  if (storedUsers.some(u => u.username === username)) {
    return false;
  }

  const newUser = {
    id: Date.now(),
    name,
    username,
    password
  };

  storedUsers.push(newUser);
  localStorage.setItem("users", JSON.stringify(storedUsers));
  localStorage.setItem("loggedInUser", JSON.stringify(newUser));
  return true;
}

function getAllUsers() {
  return JSON.parse(localStorage.getItem("users")) || users;
}
