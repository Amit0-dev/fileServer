const fs = require("node:fs");
const path = require("node:path");
const busboy = require("busboy");

const uploadFileController = (req, res) => {
    const bb = busboy({ headers: req.headers });

    bb.on("file", (name, file, info) => {
        const destDirPath = path.join(__dirname, "../files");

        const filePath = path.join(destDirPath, `${Date.now()}-${info.filename}`);

        file.pipe(fs.createWriteStream(filePath));

        file.on("close", () => {
            console.log(`File upload completed !`);
        });
    });

    bb.on("close", () => {
        res.writeHead(303, { Connection: "close" });
        res.end("Uploaded successfully !");
    });

    req.pipe(bb);
};

module.exports = { uploadFileController };
