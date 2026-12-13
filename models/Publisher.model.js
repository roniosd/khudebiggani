import mongoose from "mongoose";
import bcrypt from "bcrypt";
const PublisherSchema = mongoose.Schema(
  {
    en_publication: { type: String, maxlength: 200, required: true },
    bn_publication: { type: String, maxlength: 200, required: true },
    publisher: { type: String },
    established: { type: String },
    publisherSlug: { type: String, unique: true },
    // social:{type:String},
    website: { type: String },
    address: { type: String },
    award: { type: String },
    description: { type: String },
    tnt: { type: String },
    email: { type: String, required: true },
    photo: { type: String },
    password: { type: String },
    bm_discount: { type: Number, default: 0 },
    re_discount: { type: Number, default: 0 },
    pre_discount: { type: Number, default: 0 },
    isAlbumCreated: { type: Number, default: 0 },
    showInFrontPage: { type: Boolean, default: false },
    status: { type: Number, default: 0 },
    isAdmin: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

// ✅ Password compare
PublisherSchema.methods.comparePassword = function (password) {
  return bcrypt.compare(password, this.password);
};

const PublisherModel =
  mongoose.models.Publisher ||
  mongoose.model("Publisher", PublisherSchema, "publishers");
export default PublisherModel;
