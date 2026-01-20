const jwt = require("jsonwebtoken");
const User = require("../Models/User");
const protect = async (req, res, next) => {
  let token = req.headers.authorization?.split(" ")[1];

  if (!token)
    return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = await User.findById(decoded.id).select("-password_hash");

    if (!req.user)
      return res.status(404).json({ message: "User not found" });

    next();
  } catch (error) {
    return res.status(403).json({ message: "Invalid or expired token", error });
  }
};
module.exports = protect;