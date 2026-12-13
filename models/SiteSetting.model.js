import mongoose from "mongoose";

const SiteSettingSchema = mongoose.Schema(
    {
        siteName:{type:String, required:true},
        siteTitle:{type:String, required:true},
        contact1:{type:String, required:true},
        contact2:{type:String},
        copyright:{type:String, required:true},
        email:{type:String, required:true},
        address:{type:String},
        facebook:{type:String},
        twitter:{type:String},
        youtube:{type:String},
        instagram:{type:String},
        siteDescription:{type:String},
        sitePrivacy:{type:String},
        siteFavicon:{type:String, required:true},
        siteLogo:{type:String, required:true},
        footerLogo:{type:String},
        footerMenu1:mongoose.Schema.Types.ObjectId,
        footerMenu2:mongoose.Schema.Types.ObjectId,
        delChargeInDhaka:{type:Number},
        delChargeOutDhaka:{type:Number}
    },
    {timestamps: true}
);

const SiteSettingModel =
  mongoose.models.SiteSetting ||
  mongoose.model("SiteSetting", SiteSettingSchema, "sitesettings");
export default SiteSettingModel;