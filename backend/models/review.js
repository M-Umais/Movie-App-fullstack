import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    tmdb_id: { type: Number, required: true },
    media_type: { type: String, enum: ["movie", "tv"], required: true },
    rating: { type: Number, min: 0, max: 10, required: true },
    review: { type: String, maxlength: 1000 },
  },
  { timestamps: true }
);

// Leave ONE review per movie/tv show
reviewSchema.index({ user: 1, tmdb_id: 1, media_type: 1 }, { unique: true });

export default mongoose.model("Review", reviewSchema);
