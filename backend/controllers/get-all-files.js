const fs = require("node:fs");
const path = require("node:path");

const getAllFilesController = (req, res) => {
    const destDirPath = path.join(__dirname, "../files");
    fs.readdir(destDirPath, (err, files) => {
        if (err) {
            res.writeHead(500, { "Content-Type": "text/plain" });
            res.end("Error reading files");
            return;
        }
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(files));
    });
};

module.exports = { getAllFilesController };
