const createState = require("./state");
const fs = require("fs");
const path = require("path");

const BOOTSTRAP_DIR = path.join(
    __dirname,
    "../../database/bootstrap/transactions"
);

function getTransactionFiles() {

    return fs
        .readdirSync(BOOTSTRAP_DIR)
        .filter(file => file.endsWith(".json"))
        .sort();

}

function loadTransactions() {

    const transactions = [];

    for (const file of getTransactionFiles()) {

        const data = JSON.parse(
            fs.readFileSync(
                path.join(BOOTSTRAP_DIR, file),
                "utf8"
            )
        );

        transactions.push(...data.items);

    }

    transactions.sort((a, b) => {

        const aTime = new Date(
            a.createdAt ??
            a.date ??
            a.timestamp ??
            0
        ).getTime();

        const bTime = new Date(
            b.createdAt ??
            b.date ??
            b.timestamp ??
            0
        ).getTime();

        return aTime - bTime;

    });

    return transactions;

}

module.exports = {

    loadTransactions,

    createState

};