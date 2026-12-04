// All URLs are requested concurrently, but output must preserve argument order.
const http = require('http');

const args = process.argv.slice(2);

// result is indexed by URL position so completion timing does not reorder output.
let result = [];
let count = 0;

args.forEach((url, index) =>
{
    http.get(url, response =>
    {
        response.setEncoding('utf8');

        response.on('error', err =>
        {
            console.error(err);
        });

        let collectedData = '';

        response.on('data', data =>
        {
            collectedData += data;
        });

        response.on('end', () =>
        {
            result[index] = collectedData;
            count++;

            // Wait until every URL has completed before printing in original order.
            if (count === args.length)
            {
                result.forEach(data =>
                {
                    console.log(data);
                });
            }
        });
    });
});