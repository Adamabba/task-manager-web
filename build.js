const fs = require("fs");

const files = [
    "index.html",
    "style.css",
    "script.js",
    "tasks.js"
];

fs.mkdirSync("dist", { recursive: true });

for (const file of files) {
    fs.copyFileSync(file, "dist/" + file);
}

console.log("BUILD SUCCESS");