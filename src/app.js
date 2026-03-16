const express = require("express");
const app = express();
const connectDB = require("./config/database");
const User = require("./models/user");

app.post("/signup", async (req, res) => {
  const userObj = {
    firstName: "Vitat",
    lastName: "Kohli",
    emailId: "sampad@gmail.com",
    password: "sampad123",
  };
  // Creating a new instence of my user model
  const user = new User(userObj);
  try {
    await user.save();
    res.send("User added successfully!!");
  } catch (error) {
    res.status(400).send('Error while Saving' + error.message);
  }
});

connectDB()
  .then(() => {
    console.log("Database Connacted");
    app.listen(7777, () => {
      console.log(`Example app listening at http://localhost:7777}`);
    });
  })
  .catch((err) => {
    console.err("Database connection faild");
  });
