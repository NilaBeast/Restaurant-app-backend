const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const { getProfile, updateProfile } = require("../controller/profileController");

const router = express.Router();

router.get("/", protect, getProfile);
router.put("/", protect, upload.single("profileImage"), updateProfile);

module.exports = router;
