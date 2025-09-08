import Auth from "../models/auth.models.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { FoodPartner } from "../models/foodPartner.models.js";
export const register = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    const isAlreadyRegistered = await Auth.findOne({ email });

    if (isAlreadyRegistered) {
      return res.status(400).json({ message: "User already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new Auth({
      fullName,
      email,
      password: hashedPassword,
    });

    await newUser.save();

    const token = jwt.sign(
      {
        id: newUser._id,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res
      .status(201)
      .cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 24 * 60 * 60 * 1000,
      })
      .json({
        message: "User registered successfully",
        user: {
          id: newUser._id,
          fullName: newUser.fullName,
          email: newUser.email,
          token,
        },
      });
  } catch (error) {
    res.status(500).json({ message: error.message || "Server Error" });
  }
};
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await Auth.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );
    res
      .status(200)
      .cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 24 * 60 * 60 * 1000,
      })
      .json({
        message: "Login successful",
        user: {
          id: user._id,
          fullName: user.fullName,
          email: user.email,
          token,
        },
      });
  } catch (error) {
    res.status(500).json({ message: error.message || "Server Error" });
  }
};
export const logout = (req, res) => {
  res
    .status(200)
    .clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    })
    .json({ message: "Logout successful" });
};

export const foodPartnerRegister = async (req, res) => {
  try {
    const { name, email, password, contactName, phone, address } = req.body;

    const isAlreadyRegistered = await FoodPartner.findOne({ email });

    if (isAlreadyRegistered) {
      return res
        .status(400)
        .json({ message: "Food Partner already registered" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const newFoodPartner = new FoodPartner({
      name,
      email,
      contactName,
      phone,
      address,
      password: hashedPassword,
    });
    await newFoodPartner.save();

    const token = jwt.sign(
      {
        id: newFoodPartner._id,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res
      .status(201).cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 24 * 60 * 60 * 1000,
      })  
      .json({
        message: "Food Partner registered successfully",
        foodPartner: {
          id: newFoodPartner._id,
          name: newFoodPartner.name,
          email: newFoodPartner.email,
        },
        token,
      });
  } catch (error) {
    res.status(500).json({ message: error.message || "Server Error" });
  }
};

export const foodPartnerLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const foodPartner = await FoodPartner.findOne({ email });
    if (!foodPartner) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      foodPartner.password
    );
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    const token = jwt.sign(
      {
        id: foodPartner._id,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );
    res
      .status(200)
      .cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 24 * 60 * 60 * 1000,
      })
      .json({
        message: "Login successful",
        foodPartner: {
          id: foodPartner._id,
          name: foodPartner.name,
          email: foodPartner.email,
          token,
        },
      });
  } catch (error) {
    res.status(500).json({ message: error.message || "Server Error" });
  }
};
export const foodPartnerLogout = (req, res) => {
  res
    .status(200)
    .clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    })
    .json({ message: "Logout successful" });
};
