const path = require("path");
const fs = require("fs");

const fullPath = path.join(__dirname, "files");


// for (let i = 1; i <= 3; i++) {
//     fs.writeFileSync(`${filePath}/file${i}.txt`, `This is node JS ${i}`);
// }

fs.readdir(fullPath, (error, file) => {
    file.forEach((data) => {
        console.log(data);
    })
})