import mongoose from "mongoose";

const RoleSchema = mongoose.Schema(
    {
        name:{type:String},
        actions:[String],
        status:{type:Boolean,default:true}
    },
    {timestamps: true}
);

const RoleModel =
  mongoose.models.Role ||
  mongoose.model("Role", RoleSchema, "roles");
export default RoleModel;