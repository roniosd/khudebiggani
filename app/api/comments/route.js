import { ConnectDB } from "@/lib/DatabaseConnection";
import { errormessage } from "@/lib/HelperFuncation";
import CommentModel from "@/models/Comment.model";
import { NextResponse } from "next/server";

export const GET = async (request) => {
  try {
    await ConnectDB();

    const searchParams = request.nextUrl.searchParams;

    const limit = parseInt(searchParams.get("limit"), 10) || 10;
    const page = parseInt(searchParams.get("page"), 10) || 1;
    const status = searchParams.get("status");
    const review_id = searchParams.get("review_id");
    const blog_id = searchParams.get("blog_id");
    const comment_id = searchParams.get("comment_id");
    const reader_id = searchParams.get("reader_id");

    const skip = (page - 1) * limit;

    let filter = {};
    if (status) filter.status = status;
    if (review_id) {
      filter.entity_id = review_id;
      filter.entity_type = "review";
    }

    if (blog_id) {
      filter.entity_id = blog_id;
      filter.entity_type = "blog";
    }

    if (comment_id) filter._id = comment_id;
    if (reader_id) filter.reader_id = reader_id;

    const pipeline = [
      { $match: filter },

      {
        $addFields: {
          entity_object_id: { $toObjectId: "$entity_id" },
          reader_object_id: { $toObjectId: "$reader_id" },
        },
      },

      {
        $lookup: {
          from: "readers",
          localField: "reader_object_id",
          foreignField: "_id",
          as: "reader",
        },
      },
      {
        $unwind: {
          path: "$reader",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $lookup: {
          from: "comments",
          localField: "entity_object_id",
          foreignField: "_id",
          as: "comment",
        },
      },
      {
        $unwind: {
          path: "$comment",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $lookup: {
          from: "blogs",
          localField: "entity_object_id",
          foreignField: "_id",
          as: "blog",
        },
      },
      {
        $unwind: {
          path: "$blog",
          preserveNullAndEmptyArrays: true,
        },
      },

      { $sort: { createdAt: -1 } },
      { $skip: skip },
      { $limit: limit },

      {
        $project: {
          comments: 1,
          entity_type: 1,
          entity_id: 1,
          reader_id: 1,
          status: 1,
          createdAt: 1,
          comments2: "$comment.comments",
          blogTitle: "$blog.titleInBangla",
          readerBnName: "$reader.fullname",
          isAuthor: "$reader.authorVerification.isAuthor",
          readername: "$reader.fullname",
          readerPhoto: "$reader.readerPhoto",
        },
      },
    ];

    const data = await CommentModel.aggregate(pipeline);
    const total = await CommentModel.countDocuments(filter);

    return NextResponse.json({
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    errormessage(error);
  }
};
