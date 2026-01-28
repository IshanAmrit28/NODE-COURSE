// Core Module
const path = require("path");

// External Module
const express = require("express");
const { default: mongoose } = require("mongoose");
const MONGO_URL = "";
const cors = require("cors");
//Local Module
const rootDir = require("./utils/pathUtil");
const todoItemRouter = require("./routes/todoitemRoutes");
const errorsController = require("./controllers/errors");

const app = express();

app.use(express.urlencoded());
app.use(express.json());
app.use(cors());
app.use("/api/todo", todoItemRouter);
app.use(errorsController.pageNotFound);

const PORT = 3000;
mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log("Connected to MongoDB using Mongoose");
    app.listen(PORT, () => {
      console.log(`Server running on address http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Error connecting to MongoDB with Mongoose", err);
  });
