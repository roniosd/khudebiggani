import mongoose from "mongoose";

const MediaSchema = mongoose.Schema(
    {
        entityId: {type:String},
        fileName: {type:String},
        fileType: {type:String},
        fileFor: {type:String},
        width: {type:String},
        height: {type:String},
        size: {type:String}
    },
    {timestamps: true}
);

const MediaModel =
  mongoose.models.Media ||
  mongoose.model("Media", MediaSchema, "media");
export default MediaModel;