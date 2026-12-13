import mongoose from "mongoose";

const CategorySchema = mongoose.Schema(
  {
    nameinEnglish: { type: String, require: true },
    nameinBangla: { type: String, require: true },
    slug: { type: String, required: true, unique: true },
    categoryType: { type: String, required: true },
    description: { type: String },
    parent: { type: String },
    img: { type: String },
    template: { type: String },
    position: { type: Number },
    showInFrontPage: { type: Boolean, default: false },
    status: { type: Number, default: 0 },
    isIconCategory: { type: String, default: "false" },
    svgIcon: { type: String },
  },
  { timestamps: true }
);

const CategoryModel =
  mongoose.models.Category ||
  mongoose.model("Category", CategorySchema, "categories");
export default CategoryModel;
