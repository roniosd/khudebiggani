import mongoose from "mongoose";

const CartSchema = mongoose.Schema(
  {
    readerId: { type: String, required: true },
    productId: { type: String },
    productName: { type: String },
    author: { type: String },
    cover: { type: String },
    price: { type: Number },
    coverPrice: { type: Number },
    quantity: { type: Number, default: 1 },
    confirm: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export { CartSchema };
const CartModel =
  mongoose.models.Cart || mongoose.model("Cart", CartSchema, "carts");
export default CartModel;
