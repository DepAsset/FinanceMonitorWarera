const fs = require("fs");
const path = require("path");

function read(name) {

    return JSON.parse(

        fs.readFileSync(

            path.join(
                __dirname,
                "../../database",
                `${name}.json`
            ),

            "utf8"

        )

    );

}

module.exports = {

    inventory: () => read("inventory"),

    ledger: () => read("ledger"),

    history: () => read("history"),

    analytics: () => read("analytics"),

    dashboard: () => read("dashboard")

};