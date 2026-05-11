import express from "express";
const app = express();

app.get("/api", (req, res) => {
  res.send("NONE");
});

app.listen(3000, () => {
  console.log("API is running");
});
