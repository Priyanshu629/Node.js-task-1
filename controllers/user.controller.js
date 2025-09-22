import { UserModel } from "../models/user.model.js";
import { compare, hash } from "bcryptjs";

export const registerUser = async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res
      .status(400)
      .json({ success: false, message: "All fileds are required" });
  }

  try {
    let isUserAlreadyExist = await UserModel.findOne({ email });

    if (!isUserAlreadyExist) {
      let hashedPassword = await hash(password, 12);

      let user = await UserModel.create({
        username,
        email,
        password: hashedPassword,
      });

      if (user) {
        return res
          .status(201)
          .json({ success: true, message: "user registered successfully" });
      }
    } else {
      return res
        .status(400)
        .json({ success: false, message: "user already exists" });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      errors: [{ message: error.message || "Internal Server Error" }],
    });
  }
};

export const loginUser = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: "Both username and password are required",
    });
  }
  let hasUserFound = await UserModel.findOne({ username });

  if (!hasUserFound) {
    return res.status(404).json({ success: false, message: "user not found" });
  }

  let isPasswordMatched = await compare(password, hasUserFound.password);

  if (!isPasswordMatched) {
    return res
      .status(400)
      .json({ success: false, message: "wrong email or password" });
  }

  return res.status(200).json({ success: true, message: "Login successful" });
};

export const forgetPassword = async (req, res) => {
  const { email, newPassword } = req.body;

  if (!email || !newPassword) {
    return res.status(400).json({
      success: false,
      message: "Both email and new  password are required",
    });
  }
  let hasUserFound = await UserModel.findOne({ email });

  if (!hasUserFound) {
    return res.status(404).json({ success: false, message: "user not found" });
  }
  let newHashedPassword = await hash(newPassword, 12);

  if (newHashedPassword) {
    let hasUpdatedPassword = await UserModel.findByIdAndUpdate(
      hasUserFound._id,
      { password: newHashedPassword }
    );

    if (hasUpdatedPassword) {
      return res
        .status(200)
        .json({ success: true, message: "Password updated successfully" });
    }
  }
};
