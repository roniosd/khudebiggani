import BookReviewModel from "@/models/BookReview.model";
import ProductModel from "@/models/Product.model";

export const updateBookRating = async (bookId) => {
  const result = await BookReviewModel.aggregate([
    {
      $match: {
        bookId: bookId,
        status: 1,
        rating: { $gte: 1, $lte: 5 },
      },
    },
    {
      $group: {
        _id: null,
        totalReviews: { $sum: 1 },
        averageRating: { $avg: "$rating" },
      },
    },
  ]);

  const stats = result[0] || {
    totalReviews: 0,
    averageRating: 0,
  };

  await ProductModel.findByIdAndUpdate(bookId, {
    $set: {
      totalReviews: stats.totalReviews,
      rating: Number((stats.averageRating || 0).toFixed(1)),
    },
  });
};
