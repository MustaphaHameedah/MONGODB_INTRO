const express = require("express");
const app = express();
require("./config/database");
const port = 9999;
app.use(express.json());
const userRouter = require("./router/userRoutes");

app.use(userRouter);
app.listen(port, () => {
  console.log(`Server is listening to port ${port}`);
});
