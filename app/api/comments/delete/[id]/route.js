import { ConnectDB } from "@/lib/DatabaseConnection";
import { errormessage } from "@/lib/HelperFuncation";
import CommentModel from "@/models/Comment.model";
import { isValidObjectId } from "mongoose";
import { NextResponse } from "next/server";

export async function DELETE(request, { params }) {
  try {
    await ConnectDB();

    const { id } = await params;

    if (!isValidObjectId(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid review ID" },
        { status: 400 },
      );
    }

    const deletedReview = await CommentModel.findByIdAndDelete(id);

    if (!deletedReview) {
      return NextResponse.json(
        { success: false, message: "Comment not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "আপনার মন্তব্য সফলভাবে মুছে ফেলা হয়েছে।",
    });
  } catch (error) {
    return errormessage(error);
  }
}
