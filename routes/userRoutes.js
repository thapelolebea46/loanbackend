const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const {
  register,
  login,
  getAllUsers,
  getUser,
  updateStatus
} = require("../controllers/userController");

router.post("/register", upload.single("picture"), register);
router.post("/login", login);
router.get("/users", getAllUsers);
router.get("/users/:id", getUser);
router.put("/users/:id", updateStatus);

module.exports = router;
