import http from 'node:http';
import dotenv from 'dotenv';

dotenv.config();

const port = process.env.PORT || 3000;

// const server = http.createServer((req, res) => {
//     res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8'});
//     res.end('Hello World!');
// });

// const server = http.createServer((req, res) => {
//     res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8'});
//     res.end('<h1>Hello World!</h1>');
// });

// const server = http.createServer((req, res) => {
//     res.end(req.url);
// });

// const server = http.createServer((req, res) => {
//     res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
//     if (req.url === '/user') {
//         res.write('<h1>Hello User</h1>');
//     }
//     if (req.url === '/group') {
//         res.write('<h1>Hello Group</h1>');
//     }
//     res.end();
// });

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': "application/json" });
    const url = new URL(req.url, `http://${req.headers.host}`);
    const name = url.searchParams.get('name');
    res.end(JSON.stringify({message: `Hello ${name}`}));
});

// TODO: Homework implement response with JSON as a body - {message: `Hello ${name}`}

server.listen(port, () => console.log(`Server running on port ${port}. Press Ctrl+C to stop.`));

