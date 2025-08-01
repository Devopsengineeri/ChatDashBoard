const express = require("express");
const userRouter = express.Router();
const { register, Login } = require("../controllers/userController.js");
const {
  getProfile,
  updateProfile,
  deleteAccount,
} = require("../controllers/userList.js");

const verifyToken = require("../middleware/userAuth.js");

userRouter.post("/register", register);
userRouter.post("/login", Login);

// // User routes (CRUD)
userRouter.get("/:id", verifyToken, getProfile);
userRouter.put("/:id", verifyToken, updateProfile);
userRouter.delete("/:id", verifyToken, deleteAccount);

module.exports = userRouter;
