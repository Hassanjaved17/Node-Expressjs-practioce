const reqFilter = (request, response, next) => {
    const salary = request.query.salary;
    if (!salary) {
        response.send("No Salary Provided")
    }
    else if (salary, 50000) {
        response.send("Salary is below 50k");
    }
    else {
        next();
    }
}
module.exports = reqFilter;