const express = require('express');
const app = express();
const PORT = 3000;

app.set("view engine", "ejs");
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  console.log("GET: Home Page");
  res.render("index");
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}!`);
})
