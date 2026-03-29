const fs = require("node:fs");
const path = require("node:path");

const downloadFileController = (req, res) => {
    const rawfile = req.url.split("/download/")[1];
    const fileName = decodeURIComponent(rawfile);

    const filePath = path.join(__dirname, "../files", fileName);

    if (!fs.existsSync(filePath)) {
        res.writeHead(404, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ error: "File not found" }));
    }

    const stat = fs.statSync(filePath);
    const fileSize = stat.size;

    const readStream = fs.createReadStream(filePath);

    res.writeHead(200, {
        "Content-Type": "application/octet-stream",
        "Access-Control-Allow-Origin": "*",
        "Content-Disposition": `attachment; filename="${fileName}"`,
        "Content-Length": fileSize,
    });

    readStream.on("data", (chunk) => {
        const canContinue = res.write(chunk);

        if (!canContinue) {
            readStream.pause();
        }
    });

    // how browser notify it, and give single to close
    req.on("close", () => {
        readStream.destroy();
    });

    res.on("drain", () => {
        readStream.resume();
    });

    readStream.on("end", () => {
        res.end();
    });

    readStream.on("error", () => {
        res.writeHead(500);
        res.end("Error reading file");
    });
};

module.exports = { downloadFileController };
