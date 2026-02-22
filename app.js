// modified connectDB to use try/catch to handle database errors
// fix syntax error in app.listen(missing brackets)
// properly use port from .env file

require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bookRoutes = require("./routes/bookRoutes");
const port = process.env.PORT || 3000
const app = express();
app.use(express.json());
app.use(express.urlencoded());

const connectDB = async () => {
  try{
    await mongoose.connect(process.env.DB_URL);
    console.log("DB Connected");
  }catch(error){
    console.log("db diconnected")
  }
};
connectDB();

app.use("/api", bookRoutes);

app.listen(port, () => {
  console.log("Library Server Running")
});
