import multer from "multer";
import fs from "fs";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const { type, id } = req.body;

    let folder = "";

    if (type === "publisher") {
      folder = `public/uploads/publishersphoto`;
    }

    if (type === "book") {
      folder = `public/uploads/${id}`;
    }

    if (type === "author") {
      folder = `public/uploads/authorsphoto`;
    }

    if (type === "user") {
      folder = `public/readersMedia/${id}`;
    }

    if (!fs.existsSync(folder)) {
      fs.mkdirSync(folder, { recursive: true });
    }

    cb(null, folder);
  },

  filename: function (req, file, cb) {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

export const upload = multer({ storage });
