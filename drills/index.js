const http = require('http');
const fs = require('fs/promises'); //promise-based fs module
const path = require('path');
const util = require('util')
const PORT = 3000;

// file path
const file ="C:\\Users\\91991\\Desktop\\ToDo App\\project-000\\readme.md";

// styling the text with util:styleText 
console.log(
  util.styleText(['red'], 'This is red text ') +
    util.styleText(['green', 'bold'], 'and this is green bold text ') +
    'this is normal text'
);

const readline = require('node:readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
rl.question(`What's your name?`, name => {
  console.log(`Hi ${name}!`);
  rl.close();
});

// promise-based fs.stats() method
async function Example(file) {
    try {
        const stats = await fs.stat(file);
         return {
      isDirectory: stats.isDirectory(),
      isFile: stats.isFile(),
      isSymbolicLink: stats.isSymbolicLink(), // return true if the file is a dymbolivLink and false otherwise
      size: stats.size
    };
    } catch(err) {
        return {err : err.message};
    }
}

// opening the file with a file discreptor
async function openFile(file) {
    let filehandle;
    try {
    filehandle = await fs.open(file,'r');
    console.log(filehandle.fd);
    console.log(await filehandle.readFile({encoding: 'utf8'}));
    } finally {
        if (filehandle) await filehandle.close();
    }
}

// display filecontent in the terminal 
// openFile(file);

 const Name = path.basename(file, path.extname(file)); // to get the file without extension
 const Extension = path.extname(file);
 const dir = path.dirname(file);


const server = http.createServer(async (req, res) =>{
    const result = await Example(file);
    // const files = await openFile(file);
    const response = {...result, 
        filename: Name,
        extname: Extension,
        dirname: dir,
        // fileContent: files,
    }
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(`${JSON.stringify(response, null, 4)}`);
});


// writing to a file using fs.writeFile() method

const content = "# new Content"
fs.writeFile(file, content, { flag: 'a+' }, (err, data) =>{
    if (err) {
        return;
    } else {
        console.log(data);
    }
})

// const x = 1;
// const y = 2;
// const z = 3;

// console.count(
//   'The value of x is ' + x + ' and has been checked .. how many times?'
// );

// console.count(
//   'The value of x is ' + x + ' and has been checked .. how many times?'
// );

// console.count(
//   'The value of y is ' + y + ' and has been checked .. how many times?'
// );


server.listen(PORT, ()=>{
    console.log(`server running at http://localhost:${PORT}`)
})