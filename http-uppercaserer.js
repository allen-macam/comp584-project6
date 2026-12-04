// Create an HTTP server that transforms incoming request data.
const http = require('http');
const fs = require('fs');
const args = process.argv.slice(2);
const map = require('through2-map');

const server = http.createServer((req, res) =>
{
    // Transform each request chunk to uppercase before forwarding it.
    inStream = req.pipe(map(chunk =>
    {
        return chunk.toString().toUpperCase();
    }));
    inStream.pipe(res);
});

server.listen(Number(args[0]));