const fs = require("fs");
const path = require("path");

module.exports = function saveInventory(inventory) {

    fs.writeFileSync(

        path.join(
            __dirname,
            "../database/inventory.json"
        ),

        JSON.stringify(
            inventory,
            null,
            2
        )

    );

};