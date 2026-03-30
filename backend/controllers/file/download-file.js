const { s3client } = require("../../utils/s3Client");
const { GetObjectCommand } = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");

const downloadFileController = async (req, res) => {
    const client = s3client();

    const rawfile = req.url.split("/download/")[1];
    const key = decodeURIComponent(rawfile);

    const command = new GetObjectCommand({
        Bucket: process.env.AWS_BUCKET,
        Key: key,
    });

    const url = await getSignedUrl(client, command);

    res.writeHead(200, {
        "Content-Type": "application/json",
    });

    res.end(JSON.stringify({ url: url }));
};

module.exports = { downloadFileController };
