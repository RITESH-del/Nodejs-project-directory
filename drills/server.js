const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res)=>{
    // console.log('request Headers:', req.headers);
    // to access URL and Method by object destructuring
    const {url, method } = req;
    console.log(`u made a ${method} request to ${url} `)

    res.writeHead(200, {'Content-Type':'text/plain'});


    res.end(JSON.stringify(req.headers['host']));
})

const readline = require('readline');


const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
rl.question('Whats ur name?', name => {
    console.log(`Hi ${name}!`);
    rl.close();
});

server.listen(PORT, ()=>{
    // console.log(`server running at http://localhost:${PORT}`)
})