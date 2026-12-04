// A TCP server can send a formatted timestamp whenever a client connects.
const net = require('net');
const args = process.argv.slice(2);

// Ensure every numeric date/time component occupies at least two digits.
function zeroFill(num)
{
    return String(num).padStart(2, '0');
}

const server = net.createServer(socket =>
{
    let date = new Date();

    // JavaScript's months are zero-based, so add one before formatting.
    date = date.getFullYear() + '-' +
        zeroFill(date.getMonth() + 1) + '-' +
        zeroFill(date.getDate()) + ' ' +
        zeroFill(date.getHours()) + ':' +
        zeroFill(date.getMinutes());

    // end() writes the final string and closes the connection.
    socket.end(date + '\n');
});

server.listen(Number(args[0]));