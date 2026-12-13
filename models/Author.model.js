import mongoose from "mongoose";

const AuthorSchema = mongoose.Schema(
  {
    en_author: { type: String, maxlength: 200, required: true },
    bn_author: { type: String, maxlength: 200, required: true },
    authorSlug: { type: String, unique: true, required: true },
    dob: { type: String },
    nickName: { type: String },
    bio: { type: String },
    award: { type: String },
    social: { type: String },
    photo: { type: String },
    cover: { type: String },
    status: { type: Number, default: 0 },
    email: { type: String },
    phone: { type: String },
    vefificationcode: { type: String },
    readerId: mongoose.Schema.Types.ObjectId,
    gender: { type: String, required: true },
    showInFrontPage: { type: Boolean, default: false },
  },
  { timestamps: true },
);

const AuthorModel =
  mongoose.models.Author || mongoose.model("Author", AuthorSchema, "authors");
export default AuthorModel;
