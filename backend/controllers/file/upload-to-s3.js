const { readFile } = require("node:fs/promises");
const { PutObjectCommand, S3ServiceException } = require("@aws-sdk/client-s3");
const { s3client } = require("../../utils/s3Client.js");

const uploadToS3 = async (bucket, key, filePath) => {
    console.log({
        bucket,
        key,
        filePath,
    });

    const s3Client = s3client();

    const command = new PutObjectCommand({
        Bucket: bucket,
        Key: key,
        Body: await readFile(filePath),
        // ContentDisposition: "inline",
        // ContentType: "image/png",
    });

    try {
        const response = await s3Client.send(command);
        console.log(response);
    } catch (error) {
        if (error instanceof S3ServiceException && error.name === "EntityTooLarge") {
            console.error(
                `Error from S3 while uploading object to ${bucketName}. \
    The object was too large. To upload objects larger than 5GB, use the S3 console (160GB max) \
    or the multipart upload API (5TB max).`,
            );
        } else if (error instanceof S3ServiceException) {
            console.error(
                `Error from S3 while uploading object to ${bucketName}.  ${caught.name}: ${caught.message}`,
            );
        } else {
            throw error;
        }
    }
};

module.exports = { uploadToS3 };
