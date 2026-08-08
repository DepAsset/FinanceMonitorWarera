const fs = require("fs");
const path = require("path");

module.exports = function saveLedger(ledger) {

    fs.writeFileSync(

        path.join(
            __dirname,
            "../database/ledger.json"
        ),

        JSON.stringify(
            ledger,
            null,
            2
        )

    );

};