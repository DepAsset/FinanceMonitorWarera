module.exports = function addHistory(state, tx) {

    state.history.push({
        id: tx._id,
        date: tx.createdAt,
        type: tx.transactionType,
        money: tx.money ?? 0,
        item: tx.itemCode ?? null,
        quantity: tx.quantity ?? null
    });

};