import { ConnectDB } from "@/lib/DatabaseConnection";
import { errormessage } from "@/lib/HelperFuncation";
import { escapeRegex } from "@/lib/utils";
import CategoryModel from "@/models/Category.model";
import { NextResponse } from "next/server";

export const GET = async (request) => {
  try {
    await ConnectDB();

    const searchParams = request.nextUrl.searchParams;

    const limit = parseInt(searchParams.get("limit"), 10) || 10;
    const page = parseInt(searchParams.get("page"), 10) || 1;

    const isFrontPage = searchParams.get("frontPage");
    const isIcon = searchParams.get("icon");

    const categorySlug = searchParams.get("categorySlug");
    const type = searchParams.get("type");
    const sort = searchParams.get("sort");
    const duplicate = searchParams.get("duplicate");
    const status = searchParams.get("status");
    const q = escapeRegex(searchParams.get("q"));

    let sortOption = {};

    if (sort === "asc") {
      sortOption = { nameinBangla: 1 };
    } else sortOption = { createdAt: -1 };

    const skip = (page - 1) * limit;

    let filter = {};
    if (q) {
      filter.$or = [
        { nameinBangla: { $regex: q, $options: "i" } },
        { nameinEnglish: { $regex: q, $options: "i" } },
        { slug: { $regex: q, $options: "i" } },
      ];
    }

    if (categorySlug) filter.slug = categorySlug;
    if (status) filter.status = Number(status);

    // 🔹 ADD: categoryType filter
    if (type) filter.categoryType = type;
    if (duplicate) filter.slug = { $ne: duplicate };

    if (isFrontPage === "true" && isIcon === "true") {
      filter.$or = [{ showInFrontPage: true }, { isIconCategory: "true" }];
    } else if (isFrontPage === "true") {
      filter.showInFrontPage = true;
    } else if (isIcon === "true") {
      filter.isIconCategory = "true";
    }

    const data = await CategoryModel.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await CategoryModel.countDocuments(filter);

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
