const express = require("express");

const {
  registerUser,
  loginUser,
  getUsers,
  updateUser,
  updateMyProfile,
  uploadProfileImage
} = require("../controllers/userController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();


// PUBLIC
router.post("/register", registerUser);
router.post("/login", loginUser);


// ADMIN ONLY
router.get(
  "/users",
  authMiddleware,
  adminMiddleware,
  getUsers
);

router.put(
  "/users/:id",
  authMiddleware,
  updateUser
);

router.put(
  "/users/me",
  authMiddleware,
  updateMyProfile
);

router.post(
  "/users/upload",
  authMiddleware,
  upload.single("file"),
  uploadProfileImage
);

module.exports = router;