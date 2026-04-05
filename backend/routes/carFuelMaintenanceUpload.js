import express from "express";
import multer from "multer";
import { unlinkFile } from "../middleware/unlinkFile.js";
import { uploadFile } from "../s3.js";
import { protect } from "../middleware/authMiddleware.js";
const router = express.Router();

const upload = multer({
  dest: "uploads/",
});

router.post("/:id", protect, upload.single("image"), async (req, res) => {
  const file = req.file;

  const result = await uploadFile(file);
  await unlinkFile(file.path);
  res.send(`${result.Location}`);
});

export default router;
