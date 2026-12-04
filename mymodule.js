// This module exports a callback-style helper for finding files by extension.
const fs = require('fs');

module.exports = function(dirName, fileExt, callback)
{
    fs.readdir(dirName, (err, files) =>
    {
        // Follow the callback convention: pass the error as the first argument.
        if(err)
        {
            return callback(err);
        }
        else
        {
            // Filter entries after the directory read succeeds, then return null as the error value.
            let filteredFiles = files.filter(file => file.endsWith("." + fileExt));
            callback(null, filteredFiles);
        }
    });
};

