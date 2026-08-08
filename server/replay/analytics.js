module.exports = function addAnalytics(state, tx) {

    const type = tx.transactionType;

    state.analytics[type] ??= {
        count: 0,
        money: 0
    };

    state.analytics[type].count++;
    state.analytics[type].money += Number(tx.money ?? 0);

};