const express = require("express");

const app = express(); // Create new server for our project.

app.use("/test", (req, res) => {
  res.send("Hello World");
});

app.listen(3000, () => {
  console.log("Server is running on 3000");
});
