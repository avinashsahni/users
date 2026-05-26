const express = require("express");

const {
  registerUser,
  loginUser,
  getUsers,
  updateUser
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
  adminMiddleware,
  updateUser
);

module.exports = router;