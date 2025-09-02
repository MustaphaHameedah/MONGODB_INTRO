const express = require("express");

const router = express.Router();

const {
  createUser,
  getAllUsers,
  getAuser,
  updateUser,
  deleteUser,
} = require("../controller/userController");

router.post("/createUser", createUser);
router.get("/getAll", getAllUsers);
router.get("/getOne/:id", getAuser);
router.patch("/updateUser/:id", updateUser);
router.delete("/deleteOne", deleteUser);

module.exports = router;
