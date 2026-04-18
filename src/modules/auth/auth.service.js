import bcrypt from "bcrypt";
import { generateKeyPair } from "../../services/encryption.service.js";
import { generateOTP } from "../../services/otp.service.js";
import jwt from "jsonwebtoken";
import User from "../user/user.model.js";
import { sendEmail } from "../../services/email.service.js";
import { SALT_ROUND } from "../../config/config.service.js";

export const signup = async (req) => {
  const { firstName, lastName, email, password } = req.body;

  if (!firstName || !lastName || !email || !password) {
    throw new Error("All fields are required");
  }

  const { publicKey, privateKey } = generateKeyPair();

  const existingUser = await User.findOne({ email });

  const otp = generateOTP();
  const hashedOtp = await bcrypt.hash(otp, SALT_ROUND);
  const hashedPassword = await bcrypt.hash(password, SALT_ROUND);

  if (existingUser && existingUser.isVerified) {
    throw new Error("Email already exists");
  }

  if (existingUser && !existingUser.isVerified) {
    existingUser.otp = hashedOtp;
    existingUser.password = hashedPassword;
    existingUser.otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000);
    await existingUser.save();
  } else {
    await User.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      otp: hashedOtp,
      otpExpiresAt: new Date(Date.now() + 5 * 60 * 1000),
      publicKey,
      privateKey,
    });
  }

  await sendEmail(email, "Verify your account", `OTP: ${otp}`);

  return { message: "Check your email for OTP" };
};
export const verifyOtp = async (req) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    throw new Error("Email and OTP are required");
  }

  const user = await User.findOne({ email });
  if (!user) throw new Error("User not found");

  if (!user.otpExpiresAt || user.otpExpiresAt < Date.now()) {
    throw new Error("OTP expired");
  }

  const valid = await bcrypt.compare(otp, user.otp);
  if (!valid) throw new Error("Invalid OTP");

  user.isVerified = true;
  user.otp = null;
  user.otpExpiresAt = null;

  await user.save();

  return { message: "Account verified" };
};
export const login = async (req) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new Error("Email and password are required");
  }

  const user = await User.findOne({ email });
  if (!user) throw new Error("Invalid credentials");

  if (!user.isVerified) {
    throw new Error("Please verify your account first");
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new Error("Invalid credentials");

  const token = jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  return { token };
};