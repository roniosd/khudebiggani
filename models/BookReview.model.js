import mongoose from "mongoose";

//* Status:1 = Published and 0 = Unpublished.
const BookReviewSchema = mongoose.Schema(
  {
    readerId: { type: String },
    review: { type: String },
    status: { type: Number, default: 1 },
    rating: { type: Number, default: 0 },
    cover: { type: String },
    bookName: { type: String },
    bookId: { type: String },
    writer: { type: String },
  },
  { timestamps: true },
);

const BookReviewModel =
  mongoose.models.BookReview ||
  mongoose.model("BookReview", BookReviewSchema, "bookreviews");
export default BookReviewModel;
