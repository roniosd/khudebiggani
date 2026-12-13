import mongoose from "mongoose";

const ReactionSchema = mongoose.Schema(
  {
    blogid: mongoose.Schema.Types.ObjectId,
    readerid: mongoose.Schema.Types.ObjectId,
    reaction_type: {
      type: String,
      enum: ["likes", "heart", "wow", "angry", 'love'],
    },
  },
  { timestamps: true },
);

const ReactionModel =
  mongoose.models.Reaction ||
  mongoose.model("Reaction", ReactionSchema, "reactions");
export default ReactionModel;
