const express = require("express");
const app = express();
const port = 3000;


const salaryLogic = (request, response, next) => {
    const salary = request.query.salary;
    if (!salary) {
        response.send("No Salary Provided");
    }
    else if (salary < 50000) {
        response.send("Salary is below 50k");
    }
    else {
        next();
    }
}

app.use(salaryLogic);

app.get("/", (request, response) => {
    response.send("Middleware Concept in Express Js ");
})

app.get("/about", (request, response) => {
    response.send("About");
})

app.get("/contact", (request, response) => {
    response.send("Contact");
})

app.get("/services", (request, response) => {
    response.send("Services");
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})
