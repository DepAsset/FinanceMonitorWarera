const fs = require("fs");
const path = require("path");

module.exports = function saveAnalytics(analytics) {

    fs.writeFileSync(

        path.join(
            __dirname,
            "../database/analytics.json"
        ),

        JSON.stringify(
            analytics,
            null,
            2
        )

    );

};