import jwt from "jsonwebtoken";
import User from "../models/user.js";

// Verify the tkns
export const requireAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader)
      return res.status(401).json({ message: "No token provided" });

    const token = authHeader.split(" ")[1];

    if (!token)
      return res.status(401).json({ message: "Invalid token format" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    //attach user to  the request
    req.user = await User.findById(decoded.id);

    if (!req.user)
      return res.status(401).json({ message: "User not found" });

    next();
  } catch (err) {
    console.log(err);
    res.status(401).json({ message: "Unauthorized" });
  }
};

//Check role of an users
export const requireRole = (role) => {
  return (req, res, next) => {
    if (req.user.role !== role)
      return res.status(403).json({ message: "Access denied" });

    next();
  };
};
