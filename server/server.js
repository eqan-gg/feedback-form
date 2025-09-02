const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const oracledb = require("oracledb");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Example: test route
app.get("/", (req, res) => {
  res.send("Backend is working!");
});

// TODO: later -> add Oracle DB connection + feedback form
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
