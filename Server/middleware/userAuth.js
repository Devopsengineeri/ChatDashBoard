const User = require("../models/userModel.js");
const jwt = require("jsonwebtoken");

// const SECRET_KEY = process.env.JWT_SECRET || "your_secret_key";

const verifyToken = async (req, res, next) => {
  try {
    const token = req.headers.authorization;

    if (!token) {
      return res
        .status(401)
        .json({ message: "Access Denied! No Token Provided" });
    }

    const parsedToken = jwt.verify(token, process.env.JWT_SECRET);

    if (!parsedToken) {
      return res.status(401).json({ message: "Invalid Token" });
    }

    const user = await User.findById(parsedToken.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("Token Verification Error:", error);
    return res.status(401).json({ message: "Unauthorized Access" });
  }
};

module.exports = verifyToken;
