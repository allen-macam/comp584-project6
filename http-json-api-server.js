// Build a small JSON API that converts an ISO timestamp into time components or milliseconds.
const http = require('http');
const args = process.argv.slice(2);

const server = http.createServer((req, res) =>
{
    // Parse the pathname and query separately so route and iso value are easy to inspect.
    const parsedUrl = new URL(req.url, 'http://localhost');

    // Read the ISO timestamp once and convert it to a Date object.
    let date = new Date(parsedUrl.searchParams.get('iso'));

    // This default result shape represents the parsed hour, minute, and second.
    let result =
    {
        hour: date.getHours(),
        minute: date.getMinutes(),
        second: date.getSeconds()
    };

    // Only GET requests to the parsetime route should return local time components.
    if(req.method === 'GET' && parsedUrl.pathname === '/api/parsetime')
    {
        let time = new Date(parsedUrl.searchParams.get('iso'));
        result =
        {
            hour: time.getHours(),
            minute: time.getMinutes(),
            second: time.getSeconds()
        };
    }
    // The unixtime route returns the equivalent millisecond timestamp instead.
    else if(req.method === 'GET' && parsedUrl.pathname === '/api/unixtime')
    {
        let unixTime = new Date(parsedUrl.searchParams.get('iso')).getTime();
        result = { unixtime: unixTime };
    }
    else
    {
        // Invalid routes or methods receive a plain 404 response.
        res.writeHead(404);
        return res.end();
    }

    // JSON responses should advertise their content type and receive a serialized object.
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(result));
});

server.listen(Number(args[0]));