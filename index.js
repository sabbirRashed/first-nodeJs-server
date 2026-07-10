const http = require('http');
const server = http.createServer((req, res) => {

    if (req.url === '/') {
        res.writeHead({ 'content-type': 'text/plain' });
        res.end('Hello from node server')
    }
    else if(req.url === '/login'){
        res.writeHead(200, {'content-type': 'text/plain'});
        res.end('Hey user, how are you?')
    }
})


server.listen(5000, () => {
    console.log("Server is running on port 5000")
})