const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../Models/User");

exports.register = async (req, res) =>  {
  try {
    const { username, password, role } = req.body;

    const exist = await User.findOne({ username });
    if (exist) return res.status(400).json({ message: "User already exists" });

    const password_hash = await bcrypt.hash(password, 10);

    const user = await User.create({
      username,
      password_hash,
      role
    });

    res.json({ message: "Signup successful", 
      user :{
      id: user._id,
    username: user.username,
    password : password_hash,
    role: user.role
    } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.login = async (req, res) => {
  const user = await User.findOne({ username: req.body.username });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const isMatch = await bcrypt.compare(req.body.password, user.password_hash);
  if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
  res.json({ "message": "Login successful",token });
};
