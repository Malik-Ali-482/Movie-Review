function renderMovieCard(movie) {
  return `
    <div class="col-md-3 mb-4">
      <div class="card h-100">
        <img src="${movie.poster}" class="card-img-top">
        <div class="card-body">
          <h5>${movie.title}</h5>
          <p>${movie.releaseYear}</p>
          <a href="movie.html?id=${movie.id}" class="btn btn-primary btn-sm">
            View Details
          </a>
        </div>
      </div>
    </div>
  `;
}

function loadMovies(containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = movies.map(renderMovieCard).join("");
}

function renderCarouselMovie(movie, tag) {
  const genres = movie.genre.join(', ');
  return `
    <div class="d-flex justify-content-center">
      <div class="card" style="max-width: 600px;">
        <div class="row g-0">
          <div class="col-md-4">
            <img src="${movie.poster}" class="img-fluid rounded-start" alt="${movie.title}">
          </div>
          <div class="col-md-8">
            <div class="card-body">
              <span class="badge bg-primary mb-2">${tag}</span>
              <h5 class="card-title">${movie.title}</h5>
              <p class="card-text">${movie.description}</p>
              <p class="card-text"><small class="text-muted">Release Year: ${movie.releaseYear}</small></p>
              <p class="card-text"><small class="text-muted">Genres: ${genres}</small></p>
              <a href="movie.html?id=${movie.id}" class="btn btn-primary">View Details</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function loadCarousel() {
  const carouselInner = document.getElementById('carouselInner');
  const carouselIndicators = document.getElementById('carouselIndicators');
  
  // Select 3 distinct movies
  const sortedByRating = [...movies].sort((a, b) => b.rating - a.rating);
  const topRated = sortedByRating[0];
  
  const sortedByYear = [...movies].sort((a, b) => b.releaseYear - a.releaseYear);
  const latest = sortedByYear.find(m => m.id !== topRated.id) || sortedByYear[0];
  
  const recentMovies = movies.filter(m => m.releaseYear >= 2020 && m.id !== topRated.id && m.id !== latest.id);
  const trending = recentMovies.length > 0 ? recentMovies.sort((a, b) => b.rating - a.rating)[0] : sortedByRating.find(m => m.id !== topRated.id && m.id !== latest.id) || sortedByRating[1];
  
  const featuredMovies = [
    { movie: topRated, tag: 'Top Rated' },
    { movie: latest, tag: 'Latest' },
    { movie: trending, tag: 'Trending' }
  ];
  
  let indicators = '';
  let slides = '';
  
  featuredMovies.forEach((item, index) => {
    const isActive = index === 0 ? 'active' : '';
    indicators += `<button type="button" data-bs-target="#movieCarousel" data-bs-slide-to="${index}" class="${isActive}" aria-label="Slide ${index + 1}"></button>`;
    
    slides += `
      <div class="carousel-item ${isActive}">
        ${renderCarouselMovie(item.movie, item.tag)}
      </div>
    `;
  });
  
  carouselIndicators.innerHTML = indicators;
  carouselInner.innerHTML = slides;
}

function loadTopRated() {
  const container = document.getElementById('topRatedGrid');
  const topRated = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 6);
  container.innerHTML = topRated.map(renderMovieCard).join("");
}

function loadLatest() {
  const container = document.getElementById('latestGrid');
  const latest = [...movies].sort((a, b) => b.releaseYear - a.releaseYear).slice(0, 6);
  container.innerHTML = latest.map(renderMovieCard).join("");
}

function loadAnimated() {
  const container = document.getElementById('animatedGrid');
  const animated = movies.filter(movie => movie.genre.includes('Animation')).sort((a, b) => b.rating - a.rating).slice(0, 6);
  container.innerHTML = animated.map(renderMovieCard).join("");
}
