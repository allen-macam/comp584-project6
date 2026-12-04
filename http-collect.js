// This example collects a complete HTTP response before displaying it.
const http = require('http');

const args = process.argv.slice(2);

http.get(args[0], response =>
{
    response.setEncoding('utf8');

    response.on('error', err =>
    {
        console.error(err);
    });

    // Accumulate chunks locally because 'data' events may arrive in pieces.
    let collectedData = '';

    response.on('data', data =>
    {
        collectedData += data;
    });

    // The end event means every chunk has been received.
    response.on('end', () =>
    {
        console.log(collectedData.length);
        console.log(collectedData);
    });
});
