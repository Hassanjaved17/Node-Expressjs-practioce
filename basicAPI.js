const http = require("http");

http.createServer((request, response) => {
    response.writeHead(200, { 'content-Type': 'application/json' });
    response.write(JSON.stringify({ id: 1, name: "Ali", dept: "CS" }));
    response.end();
}).listen(2000);