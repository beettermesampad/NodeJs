const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose.connect(
    "mongodb+srv://beettermesampad_db_user:vSAHHiU1BtvGq0wC@clusternode.hkodf35.mongodb.net/devTinder",
  );
};

module.exports = connectDB;