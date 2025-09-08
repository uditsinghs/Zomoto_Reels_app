import { uploadFile } from "../services/storage.service.js";
import FoodItem from "../models/foodItem.models.js";

export const createFoodItem = async (req, res) => {
  try {
    const file = req.file;
    const { name, description } = req.body;
    const foodPartner = req.foodPartner._id;

    if (!file) {
      return res.status(400).json({ message: "Video file is required" });
    }

    // Pass file.path and originaaaalname
    const uploadResult = await uploadFile(file.buffer, file.originalname);

    const foodItem = await FoodItem.create({
      name,
      description,
      foodPartner,
      video: uploadResult.url,
    });

    res.status(201).json({
      message: "Food item created successfully",
      foodItem,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const getFoodItems = async (req, res) => {
  try {
    const foodItems = await FoodItem.find({}).populate(
      "foodPartner",
      "-password"
    );

    res.status(200).json({
      message: "Food items fetched successfully",
      foodItems,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};
