const fs = require("fs");
const path = require("path");

const crudPath = path.join(__dirname, "CRUD");
const myfile = `${crudPath}/CRUD.txt`

//create
// fs.writeFileSync(`${crudPath}/CRUD.txt`, "Create Read Update Delete ");
// console.log(crudPath);

//Read
// fs.readFile(myfile, 'utf-8' ,(err,file) =>{
// console.log(file);
// })

//update
fs.appendFile(myfile, ' in Node JS', (err)=>{
if(!err){
    console.log("Updated Sucessfully");
}
})

//delete

fs.unlinkSync(crudPath.txt);