const dotenv = require("dotenv");
dotenv.config();
const http = require("http");
const fs = require("fs");
const busboy = require("busboy");
const path = require("path");

http.createServer((req, res) => {
    if (req.url === "/" && req.method === "GET") {
        const htmlFilePath = path.join(__dirname, "index.html");
        res.writeHead(200, { "Content-Type": "text/html" });
        fs.createReadStream(htmlFilePath).pipe(res);
    } else if (req.url === "/upload" && req.method === "POST") {
        const bb = busboy({ headers: req.headers });

        let password = "";

        req.on("data", (chunk) => {
            password += chunk.toString();
        });

        if (password.trim() !== process.env.PASS_KEY.trim()) {
            res.writeHead(401, { "Content-Type": "text/plain" });
            res.end("Unauthorized: Incorrect password");
            return;
        }

        bb.on("file", (name, file, info) => {
            const destDirPath = path.join(__dirname, "files");

            const filePath = path.join(destDirPath, `${Date.now()}-${info.filename}`);

            file.pipe(fs.createWriteStream(filePath));

            file.on("close", () => {
                console.log(`File upload completed !`);
            });
        });

        bb.on("close", () => {
            res.writeHead(303, { Connection: "close", Location: "/" });
            res.end("Uploaded successfully !");
        });

        req.pipe(bb);
    } else if (req.url === "/files" && req.method === "GET") {
        const destDirPath = path.join(__dirname, "files");
        fs.readdir(destDirPath, (err, files) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                res.end("Error reading files");
                return;
            }
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify(files));
        });
    }
}).listen(8080, () => {
    console.log("Server is running on port 8080");
});
