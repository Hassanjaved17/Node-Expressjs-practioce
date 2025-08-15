const express = require("express");

const app = express();

app.get("/",(request ,response) =>{
      response.send("Express JS");
    })

    app.get("/contact",(request ,response) =>{
        response.send("Contact Us");
      })
  
app.listen(2000);