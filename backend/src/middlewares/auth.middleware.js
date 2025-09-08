import jwt from "jsonwebtoken";
import { FoodPartner } from "../models/foodPartner.models.js";
import Auth from "../models/auth.models.js";
export const foodPartnerMiddleware = async(req, res, next) => {
const token = req?.cookies?.token || req?.headers?.authorization?.split(" ")[1];
if (!token) {
    return res.status(401).json({ message: "Unauthorized" });

}

try {
  
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const foodPartner = await FoodPartner.findById(decoded.id).select("-password");
  if (!foodPartner) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  
  req.foodPartner = foodPartner;
  next();

} catch (error) {
    return res.status(401).json({ message: "Unauthorized" });
}

}

export const userMiddleware = async(req,res,next)=>{
  const token = req?.cookies?.token;

  if(!token){
    res.status(401).json({
      message:"unauthorized"
    })
  }

  try {
    const decoded = jwt.verify(token,process.env.JWT_SECRET);
    const user = await Auth.findById(decoded.id).select("-password");
    if(!user){
      res.status(401).json({
        message:"unauthorized"
      })
    }

    req.user = user;
    next();
  } catch (error) { 
    res.status(401).json({
      message:"unauthorized"
    })
  }
}