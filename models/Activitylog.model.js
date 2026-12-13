import mongoose from "mongoose";

const ActivitiesLog = mongoose.Schema(
    {
        readerId:mongoose.Schema.Types.ObjectId,
        acivityType:{
            type:String,
            enum: ["authorclaim","proflePhotoChange","coverPhotoChange","authorPhotoChange","birthDayChange","passwordChange","bioChange","genderChange","addressChange","emailVerification","phoneVerification","emailChange","phoneChange","post","editPost","deletePost","submitReview","editReview","deleteReview","bookPurchase","bookDonation","inviteFriend"]
        },
    },
    {timestamps: true}
);

const ActivitiesLogModel =
  mongoose.models.ActivitiesLog ||
  mongoose.model("ActivitiesLog", ActivitiesLog, "activitieslogs");
export default ActivitiesLogModel;