process.on('uncaughtException', function (err) {
  console.error('Uncaught Exception:', err.message);
});

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

const documentRoutes = require("./routes/documentRoutes");
app.use("/api/documents", documentRoutes);

module.exports = app;
