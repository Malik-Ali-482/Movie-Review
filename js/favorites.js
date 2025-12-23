function getFavorites() {
  const user = getLoggedInUser();
  if (!user) return [];
  return JSON.parse(localStorage.getItem(`favorites_user_${user.id}`)) || [];
}

function isFavorite(movieId) {
  return getFavorites().includes(movieId);
}

function toggleFavorite(movieId) {
  const user = getLoggedInUser();
  if (!user) {
    alert("Login required to add favorites.");
    return;
  }

  let favorites = getFavorites();

  if (favorites.includes(movieId)) {
    favorites = favorites.filter(id => id !== movieId);
  } else {
    favorites.push(movieId);
  }

  localStorage.setItem(
    `favorites_user_${user.id}`,
    JSON.stringify(favorites)
  );
}
