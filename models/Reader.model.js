import mongoose from "mongoose";
import bcrypt from "bcrypt";

const ReaderSchema = mongoose.Schema(
  {
    fullname: { type: String, required: true },
    dob: { type: String },
    gender: { type: String },
    username: { type: String, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, maxlength: 80 },
    readerPhoto: { type: String },
    phone: { type: String },
    altPhone: { type: String },
    shortBio: { type: String, maxlength: 120 },
    address1: { type: String },
    address: { type: String },
    address2: { type: String },
    city: { type: String },
    state: { type: String },
    postcode: { type: String },
    country: { type: String },
    achievmentVisibility: { type: Number, default: 1 },
    pointsVisibility: { type: Number, default: 0 },
    isAdmin: {
      type: Boolean,
      default: false,
    },
    status: { type: Number, default: 1 },
    isVerify: { type: Number, default: 0 },
    authorVerification: {
      isAuthor: { type: Boolean, default: false },
      authorId: mongoose.Schema.Types.ObjectId,
      claimStatus: { type: String, default: null },
      lastPhoneVerification: { type: String },
    },
    isAlbumCreated: { type: Number, default: 0 },
    rememberMe: { type: Boolean, default: false },
  },
  { timestamps: true },
);

// ✅ Pre-save hook
ReaderSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// ✅ Password compare
ReaderSchema.methods.comparePassword = function (password) {
  return bcrypt.compare(password, this.password);
};

const ReaderModel =
  mongoose.models.Reader || mongoose.model("Reader", ReaderSchema, "readers");
export default ReaderModel;
