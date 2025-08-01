const express = require("express");
const cors = require("cors");
const doenv = require("dotenv").config();
const app = express();
const dbConnection = require("./database/connection.js");
const userRouter = require("./routes/userRoute.js");
// const userListRouter = require("./routes/userListRouter.js");
const PORT = process.env.PORT || 4000;
app.use(express.json());

app.use(
  cors({
    origine: "*",
    methods: "GET,POST,PUT,DELETE",
    credentials: true,
  })
);
app.use("/app", userRouter);

app.get("/", (req, res) => {
  console.log("first");
});
app.listen(PORT, () => {
  console.log(` Server is Runnin : http://localhost:${PORT}`);
});
