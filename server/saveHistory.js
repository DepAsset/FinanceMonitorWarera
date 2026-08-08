const fs = require("fs");
const path = require("path");

module.exports = function saveHistory(history) {

    fs.writeFileSync(

        path.join(
            __dirname,
            "../database/history.json"
        ),

        JSON.stringify(
            history,
            null,
            2
        )

    );

};