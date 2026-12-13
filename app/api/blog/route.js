import { ConnectDB } from "@/lib/DatabaseConnection";
import { errormessage } from "@/lib/HelperFuncation";
import { escapeRegex } from "@/lib/utils";
import BlogModel from "@/models/Blog.model";
import { NextResponse } from "next/server";

export const GET = async (request) => {
  try {
    await ConnectDB();

    const searchParams = request.nextUrl.searchParams;

    const limit = parseInt(searchParams.get("limit"), 10) || 10;
    const page = parseInt(searchParams.get("page"), 10) || 1;

    const search = searchParams.get("q");
    const postStatus = searchParams.get("status");
    const isNew = searchParams.get("new");
    const uid = searchParams.get("uid");

    const skip = (page - 1) * limit;

    /*//! ---------------- BASIC FILTER ---------------- */
    let matchFilter = {};

    if (postStatus) matchFilter.postStatus = Number(postStatus);
    if (uid) matchFilter.uid = uid;

    /* ---------------- SEARCH FILTER ---------------- */
    if (search) {
      const safeSearch = escapeRegex(search);
      matchFilter.$or = [
        { titleInBangla: { $regex: safeSearch, $options: "i" } },
        { postCategory: { $regex: safeSearch, $options: "i" } },
      ];
    }

    /* ---------------- AGGREGATION WITH LOOKUPS ---------------- */
    const pipeline = [
      { $match: matchFilter },

      ...(isNew === "true" ? [{ $sort: { createdAt: -1 } }] : []),

      {
        $addFields: {
          uidObjectId: { $toObjectId: "$uid" },
        },
      },

      {
        $lookup: {
          from: "readers",
          localField: "uidObjectId",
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
        $project: {
          titleInBangla: 1,
          slug: 1,
          postCategory: 1,
          viewcount: 1,
          postStatus: 1,
          postdes: 1,
          uid: 1,
          postimg: 1,
          createdAt: 1,
          reactions: 1,
          comments: 1,
          

          postAuthor: "$reader.fullname",
          postReaderPhoto: "$reader.readerPhoto",
          postReaderGender: "$reader.gender",
        },
      },

      { $sort: { createdAt: -1 } },
      { $skip: skip },
      { $limit: limit },
    ];

    const data = await BlogModel.aggregate(pipeline);

    const total = await BlogModel.countDocuments(matchFilter);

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
