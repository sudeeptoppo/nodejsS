const fs = require('fs');

const date = new Date();
const options = { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' };
const formattedDate = date.toLocaleString('en-US', options);

fs.appendFileSync('log.txt', 'Hello');
fs.appendFileSync('log.txt', '\n' + formattedDate);
console.log("log added successfully");

let content = fs.readFileSync('log.txt', 'utf8');
console.log("file content:", content);
console.log("file read successfully");