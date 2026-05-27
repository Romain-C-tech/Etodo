const express = require("express");
const app = express();


app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "http://localhost:3001");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, PATCH, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");

  next();
});

app.use(express.json());

// example route
app.get("/", (req, res) => {
  res.send("API is running");
});

// routes import
app.use("/", require("./routes/auth/auth"));
app.use("/", require("./routes/todos/todos"));
app.use("/", require("./routes/user/user"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));