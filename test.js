const fs = require("fs");

const html = fs.readFileSync("index.html", "utf8");

const expectedText = "CNIT 371 DevOps Deployment";

if (!html.includes(expectedText)) {
    console.error("TEST FAILED: Expected website heading was not found.");
    process.exit(1);
}

console.log("TEST PASSED: Website heading was found.");
