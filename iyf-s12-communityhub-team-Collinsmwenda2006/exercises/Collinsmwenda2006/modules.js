// Exercise 19.1: built-in modules (fs and path)
const fs = require('fs');
const path = require('path');

// __dirname makes the paths work no matter which folder you run this from
const helloFile = path.join(__dirname, 'hello.js');

// Synchronous read: blocks until the file is loaded
console.log('--- Sync read ---');
console.log(fs.readFileSync(helloFile, 'utf-8'));

// Asynchronous read (preferred): runs the callback when ready
fs.readFile(helloFile, 'utf-8', (err, data) => {
    if (err) {
        console.error(err);
        return;
    }
    console.log('--- Async read ---');
    console.log(data);
});

fs.writeFileSync(path.join(__dirname, 'output.txt'), 'Hello, World!');
console.log('Wrote output.txt');

console.log(path.join(__dirname, 'files', 'data.json'));
console.log(path.extname('photo.jpg')); // .jpg
