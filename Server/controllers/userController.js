const bcryptjs = require("bcryptjs");
const User = require("../models/userModel.js");
const jwt = require("jsonwebtoken");
const SECRET_KEY = process.env.JWT_SECRET || "your_secret_key";
const register = async (req, res) => {
  try {
    const { userName, email, phoneNumber, password, role } = req.body;

    // Validation check
    if (!userName || !email || !password || !phoneNumber) {
      return res.status(400).json({
        message: "UserName, email, phoneNumber, and password are required",
      });
    }

    // Check if user already exists
    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hashing Password
    const hashPassword = await bcryptjs.hash(password, 10);

    // Create new user
    const newUser = await User.create({
      userName,
      email,
      phoneNumber,
      role,
      password: hashPassword,
    });

    // Generate token
    const token = jwt.sign(
      { id: newUser._id, email: newUser.email },
      SECRET_KEY,
      {
        expiresIn: "2h",
      }
    );

    res.status(201).json({ message: "User created successfully", token });
  } catch (error) {
    console.error("Registration Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// login User

const Login = async (req, res) => {
  try {
    // Correct destructuring
    const { email, password } = req.body;
    // console.log(email, password, "qqqq");

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(400)
        .json({ message: "User not found, please sign up!" });
    }

    // Compare passwords
    const isPasswordValid = await bcryptjs.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({ id: user._id, email: user.email }, SECRET_KEY, {
      expiresIn: "2h",
    });

    res.status(200).json({ message: "Login Successful", user, token });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = { register, Login };
