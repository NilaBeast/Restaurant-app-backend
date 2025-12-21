const User = require("../models/User");
const cloudinary = require("../config/cloudinary");


exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to load profile" });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 🔥 Upload image if provided
    if (req.file) {
      const b64 = Buffer.from(req.file.buffer).toString("base64");
      const dataURI = `data:${req.file.mimetype};base64,${b64}`;

      const result = await cloudinary.uploader.upload(dataURI, {
        folder: "profile-images",
      });

      user.profileImage = result.secure_url;
    }

    // Update other fields
    user.username = req.body.username || user.username;
    user.phone = req.body.phone || user.phone;

    user.address = {
      street: req.body.street || user.address?.street,
      city: req.body.city || user.address?.city,
      state: req.body.state || user.address?.state,
      pincode: req.body.pincode || user.address?.pincode,
    };

    const updatedUser = await user.save();
    res.json(updatedUser);
  } catch (error) {
    console.error("PROFILE UPDATE ERROR:", error);
    res.status(500).json({ message: "Profile update failed" });
  }
};
