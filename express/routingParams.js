const express = require("express");

const app = express();

app.set("view", "ejs");

app.get("/about/:name/:id", (request, response) => {
    const userInfo = {
        name: request.params.name,
        id: request.params.id
    }
    response.render("About", { userInfo });
})

app.listen(3000, () => {
    console.log("Server Started");
})