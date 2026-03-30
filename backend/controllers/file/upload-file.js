const fs = require("node:fs");
const path = require("node:path");
const busboy = require("busboy");
const { uploadToS3 } = require("./upload-to-s3");

const uploadFileController = (req, res) => {
    const bb = busboy({ headers: req.headers });

    let fname = "";
    let filePath = "";
    bb.on("file", (name, file, info) => {
        fname = info.filename;
        const destDirPath = path.join(__dirname, "../files");

        filePath = path.join(destDirPath, `${Date.now()}-${info.filename}`);

        file.pipe(fs.createWriteStream(filePath));

        file.on("close", () => {
            console.log(`File upload completed !`);
        });
    });

    bb.on("close", async () => {
        await uploadToS3(process.env.AWS_BUCKET, `uploads/${Date.now()}-${fname}`, filePath);

        fs.unlinkSync(filePath);

        res.writeHead(303, { Connection: "close" });
        res.end("Uploaded successfully !");
    });

    req.pipe(bb);
};

module.exports = { uploadFileController };
