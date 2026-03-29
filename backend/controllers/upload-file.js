const fs = require("fs");
const busboy = require("busboy");
const path = require("path");

export const uploadFileController = (req, res) => {
    const bb = busboy({ headers: req.headers });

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
};
