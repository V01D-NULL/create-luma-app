#!/usr/bin/env node
const createSSRProject = require("./ssr.js");
const path = require("path");
const fs = require("fs");

if (process.argv[2] == "--help" || process.argv.length < 3) {
  console.log("Usage:");
  console.log("npx create-luma-app <app-name>");
  return;
}

const appName = process.argv.splice(2)[0];
const appDirectory = path.join(process.cwd(), appName);
fs.mkdirSync(appDirectory, { recursive: true });

createSSRProject(appDirectory, appName)
  .then(() => {
    console.log(`Luma app created at $ { appDirectory }`);
  })
  .catch((error) => {
    console.error("Error creating Luma app:", error);
  });
