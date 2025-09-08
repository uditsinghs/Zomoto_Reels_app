import express from "express";
import {
  foodPartnerMiddleware,
  userMiddleware,
} from "../middlewares/auth.middleware.js";
import {
  createFoodItem,
  getFoodItems,
} from "../controllers/foodItem.controllers.js";
import multer from "multer";

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

const router = express.Router();

router.post(
  "/create",
  foodPartnerMiddleware,
  upload.single("video"),
  createFoodItem
);

router.get("/get", userMiddleware, getFoodItems);

export default router;
