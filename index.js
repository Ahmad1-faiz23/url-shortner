const express = require("express");
const { connectToMongoDB } = require("./connect");
const urlRoute = require("./routes/url");

const app = express();
const PORT = 8001;

// 🔧 Middleware
app.use(express.json());

// 🔗 MongoDB Connection
connectToMongoDB("mongodb://127.0.0.1:27017/url-shortener")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("Mongo Error", err));

// 🚏 Routes
app.use("/url", urlRoute); // POST → create short URL
app.use("/", urlRoute);   // GET  → redirect via shortId

// 🚀 Start Server
app.listen(PORT, () => {
  console.log(`Server Started at PORT ${PORT}`);
});
