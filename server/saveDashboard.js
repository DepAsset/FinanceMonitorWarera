const fs = require("fs");
const path = require("path");

module.exports = function saveDashboard(state) {

    fs.writeFileSync(

        path.join(
            __dirname,
            "../database/dashboard.json"
        ),

        JSON.stringify({

            generatedAt: new Date().toISOString(),

            cash: state.cash,

            inventory: state.inventory,

            ledger: state.ledger,

            history: state.history,

            analytics: state.analytics,

            stats: state.stats

        }, null, 2)

    );

};