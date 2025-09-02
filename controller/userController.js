const userModel = require("../models/userModel");

exports.createUser = async (req, res) => {
  const { name, email, password, gender, isMarried, age } = req.body;

  //CHECK ALREADY EXISTED USER

  const userExists = await userModel.findOne({ email: email.toLowerCase() });
  if (userExists) {
    return res.status(400).json({
      mesage: `User with email ${email} already exists`,
    });
  }
  try {
    const created = await userModel.create({
      name,
      email: email.toLowerCase(),
      password,
      gender,
      isMarried,
      age,
    });
    return res.status(201).json({
      mesage: "User created successfully",
      data: created,
    });
  } catch (error) {
    return res.status(500).json({
      mesage: "Internal server error",
      error: error.message,
    });
  }
};

//Fetch all users
exports.getAllUsers = async (req, res) => {
  try {
    const retrieved = await userModel.find();

    return res.status(200).json({
      message: "Total number of users retrieved:",
      data: retrieved,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

exports.getAuser = async (req, res) => {
  try {
    //Get id from params
    const id = req.params.id;

    //Fetch user and id
    const user = await userModel.findById(id);
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }
    return res.status(200).json({
      message: "User retrieved:",
      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const id = req.params.id;
    const { name, email, password, gender, isMarried, age } = req.body;

    const user = await userModel.findById(id);
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }
    const data = {
      name,
      email: email?.toLowerCase(),
      password,
      gender,
      isMarried,
      age,
    };
    const updatedUser = await userModel.findByIdAndUpdate(id, data, {
      new: true,
    });
    return res.status(200).json({
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const id = req.params.id;

    const deleted = await userModel.findByIdAndDelete(id);
    return res.status(200).json({
      message: "User deleted successfully",
      data: deleted,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};
