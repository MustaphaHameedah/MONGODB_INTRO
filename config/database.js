//Mongoose Importing

const mongoose = require("mongoose");
require("dotenv").config();
//Connect to DB
mongoose
  .connect(
    "mongodb+srv://mustaphahameedah16_db_user:PlU7EI1rOz2EA8zt@mongodb-intro.cs8tqwi.mongodb.net/"
  )
  .then(() => {
    console.log("Database connected successfully");
  })
  .catch((error) => {
    console.log("Error connecting database: ", error.message);
  });
