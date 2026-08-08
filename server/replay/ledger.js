module.exports = function addLedgerEntry(state, tx) {

    state.ledger.push({
        id: tx._id,
        type: tx.transactionType,
        date: tx.createdAt,
        money: tx.money ?? 0,
        item: tx.itemCode ?? null,
        quantity: tx.quantity ?? null
    });

};