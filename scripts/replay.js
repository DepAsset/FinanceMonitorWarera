require("dotenv").config();

const saveInventory = require("../server/saveInventory");
const {loadTransactions,createState} = require("../server/replay/replay");
const applyTransaction = require("../server/replay/applyTransaction");
const saveLedger = require("../server/saveLedger");
const saveHistory = require("../server/saveHistory");
const saveAnalytics = require("../server/saveAnalytics");
const saveDashboard = require("../server/saveDashboard");

(async () => {

    console.clear();

    console.log("========================================");
    console.log("       WARERA TRANSACTION REPLAY");
    console.log("========================================");

    const transactions = loadTransactions();

    const state = createState();

    let processed = 0;

    for (const transaction of transactions) {

        applyTransaction(state, transaction);

        processed++;

        if (processed % 1000 === 0) {

            process.stdout.write(
                `\rProcessed ${processed.toLocaleString()} / ${transactions.length.toLocaleString()}`
            );

        }

    }

    console.log("\n");
    console.log("Replay Complete.");
    console.log(`Processed ${processed.toLocaleString()} transactions.`);

    saveInventory(state.inventory);
    saveLedger(state.ledger);
    saveHistory(state.history);
    saveAnalytics(state.analytics);
    saveDashboard(state);
    

    console.log();
    console.log("✅ Inventory saved.");
    console.log("✅ Ledger saved.");
    console.log("✅ History saved.");
    console.log("✅ Analytics saved.");
    console.log("✅ Dashboard saved.");

})();