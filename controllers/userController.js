const User = require("../models/User");
const bcrypt = require("bcryptjs");

exports.register = async (req, res) => {
  try {
    const { uniqueNumber, name,surname,status, pin } = req.body;

    const exists = await User.findOne({ uniqueNumber });
    if (exists)
      return res.status(400).json({ msg: "Unique number already exists" });

    const hashedPin = await bcrypt.hash(pin, 10);

    const newUser = await User.create({
      uniqueNumber,
      surname,
      status,
      name,
      pin: hashedPin,
      picture: req.file ? req.file.path : null
    });

    res.json({ msg: "User created", newUser });
  } catch (err) {
    res.status(500).json({ err });
  }
};

exports.login = async (req, res) => {
  try {
    const { uniqueNumber, pin } = req.body;

    const user = await User.findOne({ uniqueNumber });
    if (!user) return res.json({ msg: "Invalid credentials" });

    const isMatch = await bcrypt.compare(pin, user.pin);
    if (!isMatch) return res.json({ msg: "Invalid credentials" });

    res.json({ msg: "Login successful", user });
  } catch (err) {
    res.status(500).json({ err });
  }
};

exports.getAllUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

exports.getUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  res.json(user);
};

exports.updateStatus = async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  res.json(user);
};
