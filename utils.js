#!/usr/bin/env node
const path = require("path");
const fs = require("fs");

function createFile(filePath, content, appDirectory) {
  const fullPath = path.join(appDirectory, filePath);
  const folderPath = path.dirname(fullPath);

  // Create the folder if it doesn't exist
  fs.mkdirSync(folderPath, { recursive: true });

  // Create the file
  fs.writeFileSync(fullPath, content, { encoding: "utf8" });
}

module.exports = {
  createFile,
};
