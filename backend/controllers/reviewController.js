import Review from "../models/review.js";
import asyncHandler from "../middlewares/asyncHandler.js";

// Add a review (only 1 per user per movie/tv show)
const addReview = asyncHandler(async (req, res) => {
  try {
    const { tmdb_id, media_type, rating, review: reviewText } = req.body;
    const userId = req.user._id;

    // Check if review by this user already exists
    const existingReview = await Review.findOne({ user: userId, tmdb_id, media_type });

    if (existingReview) {
      return res.status(400).json({ message: "You already submitted a review for this item" });
    }

    const newReview = await Review.create({
      user: userId,
      tmdb_id,
      media_type,
      rating,
      review: reviewText,
    });

    return res.status(201).json(newReview);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

// Get all reviews for a specific movie/TV show
const getReviews = asyncHandler(async (req, res) => {
  const { tmdbid } = req.params;

  const reviews = await Review.find({ tmdb_id: tmdbid }).populate("user", "username");

  return res.status(200).json(reviews);
});

export { addReview, getReviews };
