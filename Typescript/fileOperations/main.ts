import fs from 'fs';
import path from 'path';

console.log("Read file");
console.log("the current working dir " + process.cwd());

// 1. Construct the full path to the file
const filePath = path.join(process.cwd(), 'dumpFiles', '01_file.txt');

// 2. Read the file contents synchronously (UTF-8 encoding)
const data = fs.readFileSync(filePath, 'utf-8');
console.log(data);
