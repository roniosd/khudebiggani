import mongoose from "mongoose";

const BlogSchema = mongoose.Schema(
    {
        uid:{type:String,required:true},
        slug:{type:String,required:true,unique:true},
        titleInBangla:{type:String,require:true},
        postCategory:{type:String},
        postTags:[
            {
                tagName: {type:String},
                tagType: {type:String}
            }
        ],
        postAuthor:{type:String},
        reactions:{
            likes:{type:Number,default:0},
            love:{type:Number,default:0},
            angry:{type:Number,default:0}
        },
        comments:[
            {
                uid:{type:String},
                uName:{type:String},
                comment:{type:String},
                uPhoto:{type:String},
                isAuthor:{type:Boolean}
            },
        ],
        postimg:{type:String},
        postdes:{type:String,required:true},
        postStatus:{type:Number,default:1},
        relatedPost:{type:[String]},
        viewcount:{type:Number,default:0}
    },
    {timestamps: true}
);

const BlogModel =
  mongoose.models.Blog ||
  mongoose.model("Blog", BlogSchema, "blogs");
export default BlogModel;