import mongoose from "mongoose";

const ActionsSchema = mongoose.Schema(
    {
        userdefinedname:{type:String},
        actionname:{type:String},
        status:{type:Boolean,default:true}
    },
    {timestamps: true}
);

const ActionsModel =
  mongoose.models.Actions ||
  mongoose.model("Actions", ActionsSchema, "actions");
export default ActionsModel;