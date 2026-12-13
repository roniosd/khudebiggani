import mongoose from "mongoose";

const blogTagSchema = mongoose.Schema(
    {
        tagname: {type:String},
        tagtype: {type:String},
        count: {type:Number, default:1}
    }
);

const BlogtagModel =
  mongoose.models.Blogtag ||
  mongoose.model("Blogtag", blogTagSchema, "blogtags");
export default BlogtagModel;