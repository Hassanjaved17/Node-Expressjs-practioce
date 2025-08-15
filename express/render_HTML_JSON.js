const express = require("express");
const app = express();

app.get("/", (request, response) => {
    response.send("<h1>Render HTML AND JSON</h1>");
})

app.get("/api", (request, response) => {
    response.send([
        {
            name: "Hassan",
            age: 18
        },
        {
            name: "Asad",
            age: 22
        },
        {
            name: "Haris",
            age: 27
        }

    ]);

})

app.listen(2000, () => {
    console.log("server started")
});