const params = new URLSearchParams(window.location.search);
const movieId = Number(params.get("id"));
const movie = movies.find(m => m.id === movieId);

const movieDetailsDiv = document.getElementById("movieDetails");
const reviewsListDiv = document.getElementById("reviewsList");
const reviewFormDiv = document.getElementById("reviewFormContainer");

if (!movie) {
  movieDetailsDiv.innerHTML = "<p>Movie not found.</p>";
} else {
  renderMovieDetails();
  renderReviews();
  renderReviewForm();
}

document.getElementById("sortReviews").addEventListener("change", renderReviews);

function renderMovieDetails() {
  const favText = isFavorite(movie.id) ? "Remove from Favorites" : "Add to Favorites";

  movieDetailsDiv.innerHTML = `
    <div class="row">
      <div class="col-md-4">
        <img src="${movie.poster}" class="img-fluid rounded">
      </div>
      <div class="col-md-8">
        <h2>${movie.title}</h2>
        <p>${movie.description}</p>
        <p><strong>Genre:</strong> ${movie.genre.join(", ")}</p>
        <p><strong>Duration:</strong> ${formatDuration(movie.duration)}</p>
        <p><strong>Language:</strong> ${movie.language}</p>

        <button class="btn btn-outline-warning mt-2" onclick="handleFavorite()">
          <i class="fa fa-heart"></i> ${favText}
        </button>
      </div>
    </div>
  `;
}


function renderReviews() {
  let reviews = getReviews(movieId);
  const sortBy = document.getElementById("sortReviews").value;

  if (sortBy === "highest") reviews.sort((a,b) => b.rating - a.rating);
  if (sortBy === "lowest") reviews.sort((a,b) => a.rating - b.rating);
  if (sortBy === "latest") reviews.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
  if (sortBy === "oldest") reviews.sort((a,b) => new Date(a.createdAt) - new Date(b.createdAt));

  reviewsListDiv.innerHTML = reviews.length === 0
    ? "<p>No reviews yet.</p>"
    : reviews.map(renderSingleReview).join("");
}

function renderSingleReview(review) {
  return `
    <div class="border rounded p-3 mb-3">
      <strong>${review.userName}</strong>
      <div>${renderStars(review.rating)}</div>
      <p>${review.comment || ""}</p>
      <button class="btn btn-sm btn-outline-success"
        onclick="vote('${review.reviewId}','up')">
        upvote ${review.upvotes}
      </button>
      <button class="btn btn-sm btn-outline-danger"
        onclick="vote('${review.reviewId}','down')">
        downvote ${review.downvotes}
      </button>
    </div>
  `;
}

function vote(reviewId, type) {
  const user = getLoggedInUser();
  if (!user) return alert("Login required to vote.");
  voteReview(movieId, reviewId, type);
  renderReviews();
}

function handleFavorite() {
  toggleFavorite(movie.id);
  renderMovieDetails();
}


function renderReviewForm() {
  const user = getLoggedInUser();

  if (!user) {
    reviewFormDiv.innerHTML = "<p><em>Login to submit a review.</em></p>";
    return;
  }

  reviewFormDiv.innerHTML = `
    <h5>Write a Review</h5>
    <form id="reviewForm">
      <label>Rating *</label>
      <select class="form-select mb-2" id="rating" required>
        <option value="">Select</option>
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="5">5</option>
      </select>

      <textarea class="form-control mb-2" id="comment"
        placeholder="Optional comment"></textarea>

      <button class="btn btn-primary">Submit</button>
    </form>
  `;

  document.getElementById("reviewForm").addEventListener("submit", submitReview);
}

function submitReview(e) {
  e.preventDefault();

  const rating = Number(document.getElementById("rating").value);
  if (!rating) return alert("Rating is required.");

  const comment = document.getElementById("comment").value;
  const user = getLoggedInUser();

  const review = {
    reviewId: "r-" + Date.now(),
    userId: user.id,
    userName: user.name,
    rating,
    comment,
    upvotes: 0,
    downvotes: 0,
    createdAt: new Date().toISOString()
  };

  saveReview(movieId, review);
  renderReviews();
  e.target.reset();
}
