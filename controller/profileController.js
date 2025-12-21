const User = require("../models/User");
// const cloudinary = require("../config/cloudinary");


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

    if (req.file) {
      user.profileImage = `/uploads/${req.file.filename}`;
    }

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
    console.error(error);
    res.status(500).json({ message: "Profile update failed" });
  }
};
