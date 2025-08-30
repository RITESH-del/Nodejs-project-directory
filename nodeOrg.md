# Node.org Tutorial
### ___boilerplate to create a http server:___
```{javascript}
const { createServer } = require('node:http');

const hostname = '127.0.0.1';
const port = 3000;

const server = createServer((req, res) => {
  res.statusCode = 200; //indicates a succesfull response
  res.setHeader('Content-Type', 'text/plain'); 
  res.end('Hello World'); //passes the content as an argument
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});

  ```
---
### http request:
* U can use http.createServer() method to start a new server and listen to it at specifed port
* You can access request headers using the `req.headers` object And Get specific headers with `req.headers['']`.
* The `req.url` property contains the URL string that was requested, including any query parameters.This is part of the `http.IncomingMessage` object.

---
* ___What does the fs.stats() method do ? and explain its common methods ?__
  >
* ___What is a SymbolicLink file ?___
  
* ___What is path module used for? explain its common method ?___
  
* ___What is a file discriptor in .open() mathod of fs module ?___
    >A file descriptor is a reference to an open file, a number (fd) returned by opening the file using the open() method offered by the fs module. This number (fd) uniquely identifies an open file in operating system:

     ``` {javascript} 
    const fs = require('node:fs');

    fs.open('/Users/joe/test.txt', 'r', (err, fd) => {
        // fd is our file descriptor
    });

    ```
    > u can also use fs.openSync() method, which returns the file descriptor, instead of providing it in a callback

* ___Name and explain the 2 methods to read the content of a file ?___
  >readFile() - in this we passes file path,encoding scheme and a callback function that will be called with the file data(and the error).
  >readFIleSync() - in this u just need to pass the file path and and the encoding scheme. 

  u can also use a promise-based read file method.

* ___What are the fs write method in node js ?___
  > fs.writeFile(), fs.writeFileSync(), fs.appendFile() and fs.appendFileSync().




* ___What is the problem with the 3 above readFile method ?___
  >All three of fs.readFile(), fs.readFileSync() and fsPromises.readFile() read the full content of the file in memory before returning the data.This means that big files are going to have a major impact on your memory consumption and speed of execution of the program.In this case, a better option is to read the file content using streams.

## taking command line argument and passing output

* `console.log()` always return the output in string format, u can use string formatter to change their datatype on output.

* console.count() counts the number of times a string is printed, and print the count next to it. u can use it with forEach() loop to count the occurence of an object.

* You can also calculate how much time a function takes to run, using time() and timeEnd()

*  u can also style the text in the terminal, using the styleText() function from the node:util Module. 
  <!-- ```{javascript}

  ``` -->

* There might be cases where it's useful to print the call stack trace of a function, maybe to answer the question how did you reach that part of the code?You can do so using `console.trace()`.
* Node js provides the readline module to perform exactly this: get input from a readable stream such as the process.stdin stream, which during the execution of a Node.js program is the terminal input, one line at a time. ___the boilerplate code for this is mentioned below:___
  
```{javascript} 
const readline = require('node:readline');
const rl = readline.createInterface({  // creates a readline interface
  input: process.stdin, // take standard input from the CLI
  output: process.stdout,
});
rl.question(`What's your name?`, name => { // ask user for input and close the readline interface
  console.log(`Hi ${name}!`);
  rl.close();
});
```
* The question() method shows the first parameter (a question) and waits for the user input. It calls the callback function once enter is pressed. In this callback function, we close the readline interface.
  


* ___What is unidici ? what is it used for ?___
* __When to use stream feature from unidici module ?__
  >Streams is a feature in Node.js that allows you to read and write chunks of data.
* ___What is Web Socket ?___
  >WebSocket is a standardized communication protocol that enables simultaneous two-way communication over a single TCP connection. It has full-duplex or bi-directional capabilities that distinguishes it from HTTP. WebSocket achieves HTTP compatibility by using the HTTP Upgrade header to transition protocols. It allows servers to push content to clients without initial requests and maintains open connections for continuous message exchange, making it ideal for real-time data transfer with lower overhead than alternatives like HTTP polling. WebSocket communications typically occur over TCP ports 443 (secured) or 80 (unsecured), helping bypass firewall restrictions on non-web connections. The protocol defines its own URI schemes (ws:// and wss://) for unencrypted and encrypted connections respectively and supported by all major browsers.

