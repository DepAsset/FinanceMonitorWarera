const handlers = require("./handlers");

const addLedgerEntry = require("./ledger");
const addHistory = require("./history");
const addAnalytics = require("./analytics");

require("./donation");
require("./trading");
require("./countryTransfer");

function applyTransaction(state, transaction) {
    addLedgerEntry(state, transaction);
    addHistory(state, transaction);
    addAnalytics(state, transaction);

    const handler = handlers.get(
        transaction.transactionType
    );

    if (!handler) {
        return;
    }

    handler(state, transaction);

}

module.exports = applyTransaction;