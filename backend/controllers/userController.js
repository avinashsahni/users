const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// REGISTER
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });

    res.status(201).json({
      message: "User registered",
      user
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// LOGIN
const loginUser = async (req, res) => {
  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "Invalid credentials"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials"
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d"
      }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// GET ALL USERS (ADMIN)
const getUsers = async (req, res) => {
  try {

    const users = await User.find().select("-password");

    res.status(200).json(users);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const updateMyProfile = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user.id,
      {
        name: req.body.name,
      },
      {
        new: true,
      }
    );

    res.json({
      message: "Profile updated",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// UPDATE USER
const updateUser = async () => {
  try {
    const response = await fetch(
      "http://localhost:5000/api/users/me",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify({
          name,
        }),
      }
    );

    const data = await response.json();

    alert(data.message);

    localStorage.setItem("name", name);
  } catch (error) {
    console.log(error);
  }
};

const uploadProfileImage = async (req, res) => {

  try {

    // multer adds uploaded file here
    if (!req.file) {

      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    // file path
    const imagePath = `/uploads/${req.file.filename}`;

    // update user
    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      {
        profileImage: imagePath,
      },
      {
        new: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Profile image uploaded successfully",

      file: {
        originalName: req.file.originalname,
        fileName: req.file.filename,
        path: imagePath,
        size: req.file.size,
        mimeType: req.file.mimetype,
      },

      user: updatedUser,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getUsers,
  updateUser,
  updateMyProfile,
  uploadProfileImage,
};