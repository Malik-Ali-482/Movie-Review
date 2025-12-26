const MOVIES_PER_PAGE = 8;

let currentPage = 1;
let filteredMovies = [...movies];

const moviesContainer = document.getElementById("moviesContainer");
const pagination = document.getElementById("pagination");
const searchInput = document.getElementById("searchInput");
const genreFilter = document.getElementById("genreFilter");
const sortMovies = document.getElementById("sortMovies");

/* ---------- INITIAL LOAD ---------- */

populateGenreFilter();

// Clear any pre-filled value from browser autofill
searchInput.value = '';

// Handle URL parameters
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('sort') === 'rating') {
  sortMovies.value = 'rating';
}
if (urlParams.get('sort') === 'latest') {
  sortMovies.value = 'year';
}
if (urlParams.get('filter') === 'animation') {
  genreFilter.value = 'Animation';
}

applyFilters();

/* ---------- EVENT LISTENERS ---------- */

searchInput.addEventListener("input", applyFilters);
genreFilter.addEventListener("change", applyFilters);
sortMovies.addEventListener("change", applyFilters);

/* ---------- FUNCTIONS ---------- */

function populateGenreFilter() {
  const genres = new Set();
  movies.forEach(m => m.genre.forEach(g => genres.add(g)));

  genres.forEach(g => {
    genreFilter.innerHTML += `<option value="${g}">${g}</option>`;
  });
}

function applyFilters() {
  const searchValue = searchInput.value.toLowerCase();
  const selectedGenre = genreFilter.value;
  const sortValue = sortMovies.value;

  filteredMovies = movies.filter(movie => {
    const matchesTitle = movie.title.toLowerCase().includes(searchValue);
    const matchesGenre = selectedGenre
      ? movie.genre.includes(selectedGenre)
      : true;
    return matchesTitle && matchesGenre;
  });

  if (sortValue === "rating") {
    filteredMovies.sort((a, b) => b.rating - a.rating);
  }

  if (sortValue === "year") {
    filteredMovies.sort((a, b) => b.releaseYear - a.releaseYear);
  }

  currentPage = 1;
  renderMovies();
  renderPagination();
}

function renderMovies() {
  const start = (currentPage - 1) * MOVIES_PER_PAGE;
  const end = start + MOVIES_PER_PAGE;
  const pageMovies = filteredMovies.slice(start, end);

  moviesContainer.innerHTML = pageMovies.length === 0
    ? "<p>No movies found.</p>"
    : pageMovies.map(renderMovieCard).join("");
}

function renderMovieCard(movie) {
  const favIcon = isFavorite(movie.id)
    ? '<i class="fa-solid fa-heart text-danger"></i>'
    : '<i class="fa-regular fa-heart"></i>';

  return `
    <div class="col-lg-3 col-md-4 col-sm-6 mb-4">
      <div class="card h-100 position-relative">

        <span class="position-absolute top-0 end-0 m-2"
              style="cursor:pointer"
              onclick="toggleFavorite(${movie.id}); applyFilters();">
          ${favIcon}
        </span>

        <img src="${movie.poster}" class="card-img-top">

        <div class="card-body d-flex flex-column">
          <h6>${movie.title}</h6>
          <small class="text-muted">${movie.releaseYear}</small>

          <div class="mt-auto">
            <a href="movie.html?id=${movie.id}" class="btn btn-sm btn-primary w-100">
              View Details
            </a>
          </div>
        </div>
      </div>
    </div>
  `;
}


function renderPagination() {
  const totalPages = Math.ceil(filteredMovies.length / MOVIES_PER_PAGE);
  pagination.innerHTML = "";

  for (let i = 1; i <= totalPages; i++) {
    pagination.innerHTML += `
      <li class="page-item ${i === currentPage ? "active" : ""}">
        <button class="page-link" onclick="goToPage(${i})">${i}</button>
      </li>
    `;
  }
}

function goToPage(page) {
  currentPage = page;
  renderMovies();
}
