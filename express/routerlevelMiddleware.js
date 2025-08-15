const express = require("express");
const reqFilter = require("./middleware");
const route = express.Router();
const app = express();
const port = 3000;

route.use(reqFilter);

app.get("/", reqFilter,(request, response)=>{
response.send("Router level Middleware");
})


app.get("/about", reqFilter,(request, response)=>{
    response.send("about");
    })

    app.get("/services",(request, response)=>{
        response.send("services");
        })


        app.get("/",(request, response)=>{
            response.send("contact");
            })
app.listen(port,()=>{
    console.log("server running on port 3000");
})
            








