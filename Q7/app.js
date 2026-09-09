// Experiment 7: Simple containerized Node.js application
// Returns a plain-text response when accessed on port 3000

const http = require("http");

const PORT = 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Hello from Docker Container!");
});

server.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});
