const runtime = () => {
  console.log(x);

 /*
Reference Error(x is not defined)--
// console.log(x);

Type Error (num is not a function)--
let num = 98;
num();

Invalid JSON parse(SyntaxError)--
let jsonString = "{ name: 'john'}" ;//Invalid JSON (single quotes)

File  not found error (fs module)--
const fs = require('fs');
fs.readFileSync('nonxistentFile.txt'); //Throws Error:ENOENT(file not found)
*/
};

module.exports = runtime;
