const mongoose = require("mongoose");
mongoose
  .connect("mongodb://localhost:27017/UserDetails")
  .then(() => {
    console.log("Mongodb Connection Successfully");
  })
  .catch((error) => {
    console.log(`Mongodb connection Error`, error);
  });
