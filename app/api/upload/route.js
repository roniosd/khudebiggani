import { NextResponse } from "next/server";
import { ConnectDB } from "@/lib/DatabaseConnection";
import MediaModel from "@/models/Media.model";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import sharp from "sharp";

export const runtime = "nodejs";
const FOLDER = process.env.NEXT_PUBLIC_IMAGE_FOLDER || "../public_html";
const uploadFolders = {
  publisher: `${FOLDER}/uploads/publishersphoto`,
  publishersPhoto: `${FOLDER}/uploads/publishersphoto`,
  readersMedia: `${FOLDER}/readersMedia`,
  upload: `${FOLDER}/uploads`,
  authorsPhoto: `${FOLDER}/uploads/authorsphoto`,
  author: `${FOLDER}/uploads/authorsphoto`,
  user: `${FOLDER}/readersMedia`,
};

const createSafeName = (fileName) => {
  const baseName = path
    .parse(fileName)
    .name.replace(/[^a-zA-Z0-9-_]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 100);

  return `${baseName || "image"}-${crypto.randomBytes(2).toString("hex")}`;
};

const createWatermark = () => {
  const logo = fs.readFileSync(path.join(process.cwd(), "public", "logo2.png"));
  const logoData = logo.toString("base64");

  return Buffer.from(`
    <svg width="110" height="40" viewBox="0 0 110 40">
      <image
        href="data:image/png;base64,${logoData}"
        width="110"
        height="40"
        preserveAspectRatio="xMidYMid meet"
        opacity="0.45"
      />
    </svg>
  `);
};

const processImage = async (buffer) => {
  const image = sharp(buffer, { failOn: "warning" });
  const metadata = await image.metadata();

  if (!metadata.width) throw new Error("Invalid image dimensions");

  return image
    .composite([
      { input: createWatermark(), gravity: "center" },
    ])
    .webp({ quality: 84, effort: 4 })
    .toBuffer();
};

export async function POST(req) {
  try {
    await ConnectDB();

    const formData = await req.formData();
    const files = formData.getAll("file").filter((file) => file?.arrayBuffer);
    const id = formData.get("id")?.toString() || null;
    const type = formData.get("mediaType")?.toString();
    const folder = uploadFolders[type];

    if (!files.length) {
      return NextResponse.json(
        { success: false, message: "No file uploaded" },
        { status: 400 },
      );
    }

    if (!folder) {
      return NextResponse.json(
        { success: false, message: "Invalid media type" },
        { status: 400 },
      );
    }

    const uploadedMedia = [];

    for (const file of files) {
      if (!file.type.startsWith("image/") && file.type !== "application/pdf") {
        return NextResponse.json(
          { success: false, message: `${file.name} is not a supported file` },
          { status: 400 },
        );
      }

      const inputBuffer = Buffer.from(await file.arrayBuffer());
      const isImage = file.type.startsWith("image/");
      const outputBuffer = isImage
        ? await processImage(inputBuffer)
        : inputBuffer;
      const fileName = `${createSafeName(file.name)}${isImage ? ".webp" : path.extname(file.name).toLowerCase()}`;
      const uploadDir = path.join(
        process.cwd(),
        folder,
        ...(id && type !== "upload" ? [id] : []),
      );

      fs.mkdirSync(uploadDir, { recursive: true });
      fs.writeFileSync(path.join(uploadDir, fileName), outputBuffer);

      const outputMetadata = isImage
        ? await sharp(outputBuffer).metadata()
        : {};
      uploadedMedia.push(
        await MediaModel.create({
          entityId: id,
          fileName,
          fileType: isImage ? "image/webp" : file.type,
          fileFor:
            type === "publisher" || type === "publishersPhoto"
              ? "publishersPhoto"
              : type === "upload"
                ? null
                : type,
          width: outputMetadata.width
            ? String(outputMetadata.width)
            : undefined,
          height: outputMetadata.height
            ? String(outputMetadata.height)
            : undefined,
          size: String(outputBuffer.length),
        }),
      );
    }

    return NextResponse.json({
      success: true,
      media: uploadedMedia.length === 1 ? uploadedMedia[0] : uploadedMedia,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { success: false, message: "Upload failed" },
      { status: 500 },
    );
  }
}
