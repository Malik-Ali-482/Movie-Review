document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("movieGrid")) {
    loadMovies("movieGrid");
  }
  if (document.getElementById("movieCarousel")) {
    loadCarousel();
  }
  if (document.getElementById("topRatedGrid")) {
    loadTopRated();
  }
  if (document.getElementById("latestGrid")) {
    loadLatest();
  }
  if (document.getElementById("animatedGrid")) {
    loadAnimated();
  }
});
