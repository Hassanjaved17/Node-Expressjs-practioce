function getLastName() {
   return new Promise((resolve) => {
      setTimeout(() => {
         const lastName = "Javed";
         resolve(lastName);
      }, 2000)

   });
}
async function printFullName() {
   const firstName = "Hassan";
   const lastName = await getLastName();
   console.log(`${firstName} " " ${lastName}`);
}

printFullName();
getLastName();

