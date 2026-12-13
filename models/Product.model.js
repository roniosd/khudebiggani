import mongoose from "mongoose";

const ProductSchema = mongoose.Schema(
  {
    nameInBangla: { type: String, required: true, maxlength: 200 },
    nameInEnglish: { type: String, required: true, maxlength: 200 },
    translator: { type: String, maxlength: 200 },
    bookSlug: { type: String, unique: true },
    authorId: { type: String, maxlength: 200, required: true },
    isEditor: { type: Boolean, default: false },
    publisherId: { type: String, maxlength: 200, required: true },
    categoryId: { type: String, maxlength: 200, required: true },
    isbn: { type: String, maxlength: 200 },
    series: { type: String, maxlength: 200 },
    edition: { type: String, maxlength: 200 },
    coverType: { type: String, maxlength: 200 },
    coverDesigner: { type: String, maxlength: 200 },
    numberOfPages: { type: String },
    stock: { type: Number },
    sku: { type: String },
    language: { type: String, default: "bangla" },
    dimension: { type: String },
    readingAge: { type: String },
    condition: { type: String },
    flap: { type: String },
    lookInside: { type: String },
    cover: { type: String },
    video: { type: String },
    year: { type: String },
    story: { type: String },
    desc: { type: String },
    discount: { type: Number, default: 0 },
    coverPrice: { type: Number, required: true },
    salePrice: { type: Number, required: true },
    saleType: { type: String, required: true },
    preOrderDate: { type: String },
    relatedBooks: [
      {
        bookid: mongoose.Schema.Types.ObjectId,
        label: { type: String },
      },
    ],
    booktags: [
      {
        tagName: { type: String },
        tagType: { type: String },
      },
    ],
    printOut: { type: String, default: "false" },
    authorRole: { type: String, default: "writter" },
    status: { type: Number, required: true, default: 1 },
    country: { type: String },
    weight: { type: Number },
    color: { type: String },
  },
  { timestamps: true },
);

const ProductModel =
  mongoose.models.Product ||
  mongoose.model("Product", ProductSchema, "products");
export default ProductModel;
