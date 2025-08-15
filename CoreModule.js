const myFile = require("fs").writeFileSync;
// console.log(myFile);
myFile("coreModule.txt", "This is Node js");
console.log(myFile);