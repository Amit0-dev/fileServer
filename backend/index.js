const dotenv = require("dotenv");
dotenv.config();
const http = require("http");
const { uploadFileController } = require("./controllers/file/upload-file.js");
const { getAllFilesController } = require("./controllers/file/get-all-files.js");
const { downloadFileController } = require("./controllers/file/download-file.js");
const { signup, login, logout, me } = require("./controllers/auth/auth.js");

http.createServer((req, res) => {
    console.log(`Received request: ${req.method} ${req.url}`);

    // CORS headers
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

    // 🔥 Handle preflight
    if (req.method === "OPTIONS") {
        res.writeHead(204);
        return res.end();
    }

    // Route handling
    if (req.url === "/upload" && req.method === "POST") {
        uploadFileController(req, res);
    } else if (req.url === "/files" && req.method === "GET") {
        getAllFilesController(req, res);
    } else if (req.url.startsWith("/download/") && req.method === "GET") {
        downloadFileController(req, res);
    } else if (req.url === "/auth/signup" && req.method === "POST") {
        signup(req, res);
    } else if (req.url === "/auth/login" && req.method === "POST") {
        login(req, res);
    } else if (req.url === "/auth/logout" && req.method === "POST") {
        logout(req, res);
    } else if (req.url === "/auth/me" && req.method === "GET") {
        me(req, res);
    } else {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Not Found" }));
    }

    // server listening log
}).listen(8080, () => {
    console.log("Server is running on port 8080");
});
