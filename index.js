const http = require("http");

http.createServer((req, res) => {
  res.end("Hello Docker World! CTSE");
}).listen(3000);

console.log("Running on 3000");
