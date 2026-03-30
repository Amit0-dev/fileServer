const fs = require("node:fs");
const path = require("node:path");
const { listObjects } = require("./list-objects.js");

const getAllFilesController = async (req, res) => {
    const response = await listObjects(process.env.AWS_BUCKET, 10);

    res.writeHead(200, { "Content-Type": "application/json" });

    res.end(JSON.stringify(response));
};

module.exports = { getAllFilesController };
