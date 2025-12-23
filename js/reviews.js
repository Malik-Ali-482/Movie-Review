function getReviews(movieId) {
  return JSON.parse(localStorage.getItem(`reviews_movie_${movieId}`)) || [];
}

function saveReview(movieId, review) {
  const reviews = getReviews(movieId);
  reviews.push(review);
  localStorage.setItem(`reviews_movie_${movieId}`, JSON.stringify(reviews));
}

function voteReview(movieId, reviewId, type) {
  const reviews = getReviews(movieId);
  const review = reviews.find(r => r.reviewId === reviewId);
  if (!review) return;

  type === "up" ? review.upvotes++ : review.downvotes++;
  localStorage.setItem(`reviews_movie_${movieId}`, JSON.stringify(reviews));
}
