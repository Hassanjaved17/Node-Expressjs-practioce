const express = require("express");
const app = express();

app.set("view engine", "ejs");

app.get("/welcome", () => {

  const empInfo = {
    name: "Aptech",
    id: 296,
    course: ["HTML", "CSS", "PHP", "MYSQL"]
  }
  response.render("Welcome", { empInfo });
})


app.listen(2000);