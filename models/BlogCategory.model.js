import mongoose from "mongoose";

const blogCategorySchema = mongoose.Schema(
    {
        title: {type:String},
        slug: {type:String,unique:true},
    }
);

const BlogCategoryModel =
  mongoose.models.BlogCategory ||
  mongoose.model("BlogCategory", blogCategorySchema, "blogcategories");
export default BlogCategoryModel;