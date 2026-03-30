const { S3ServiceException, paginateListObjectsV2 } = require("@aws-sdk/client-s3");
const { s3client } = require("../../utils/s3Client.js");

const listObjects = async (bucketName, pageSize) => {
    const objects = [];
    const client = s3client();
    let response;

    try {
        const paginator = paginateListObjectsV2(
            { client, pageSize: Number.parseInt(pageSize) },
            { Bucket: bucketName },
        );

        for await (const page of paginator) {
            objects.push(page.Contents.map((o) => o.Key));
        }
        response = objects.map((objectList, pageNum) => {
            return {
                objectList,
                pageNum,
            };
        });
    } catch (caught) {
        if (caught instanceof S3ServiceException && caught.name === "NoSuchBucket") {
            console.error(
                `Error from S3 while listing objects for "${bucketName}". The bucket doesn't exist.`,
            );
        } else if (caught instanceof S3ServiceException) {
            console.error(
                `Error from S3 while listing objects for "${bucketName}".  ${caught.name}: ${caught.message}`,
            );
        } else {
            throw caught;
        }
    }

    return response;
};

module.exports = { listObjects };
