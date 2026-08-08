function createState() {

    return {

        cash: 0,

        inventory: {},

        ledger: [],

        analytics: {},

        dashboard: {},

        history: [],

        stats: {

            donations: 0,

            trades: 0,

            transfers: 0

        }

    };

}

module.exports = createState;