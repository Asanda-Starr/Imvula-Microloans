const express = require("express");
const multer = require("multer");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());

// File storage setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// Loan application endpoint
app.post("/apply", upload.fields([
  { name: "idProof" },
  { name: "bankStatement" },
  { name: "addressProof" }
]), (req, res) => {
  console.log("Loan application received:", req.body);
  console.log("Files:", req.files);
  res.json({ message: "Loan application submitted successfully!" });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
