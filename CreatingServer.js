const http = require("http");
// console.log(http);

http.createServer((request, response) => {
    response.writeHead(200, { 'Content-Type': 'text/html' });
    response.write("<h2>This Server is Created hrougt Node Js</h2>");
    response.end();

}).listen(2000);    