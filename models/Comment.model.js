import mongoose from "mongoose";

const CommentSchema = mongoose.Schema(
    {
        reader_id:{type:String,required:true},
        comments:{type:String,required:true},
        entity_type:{
            type:String,
            enum:['blog','review','reply']
        },
        entity_id:{type:String,required:true},
        status:{
            type:String,
            enum:['published','unpublished','reported','ban']
        }
    },
    {timestamps: true}
);

const CommentModel =
  mongoose.models.Comment ||
  mongoose.model("Comment", CommentSchema, "comments");
export default CommentModel;