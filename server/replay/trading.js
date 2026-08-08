const { addCash, removeCash } = require("./cash");
const { register } = require("./handlers");
const { COUNTRY_ID } = require("./globals");

register("trading", (state, tx) => {

    state.stats.trades++;

    const qty = tx.quantity ?? 0;
    const item = tx.itemCode;

    if (!item)
        return;

    state.inventory[item] ??= 0;

    if (tx.buyerCountryId === COUNTRY_ID) {

        state.inventory[item] += qty;
        removeCash(state, tx.money);

    }

    if (tx.sellerCountryId === COUNTRY_ID) {

        state.inventory[item] -= qty;
        addCash(state, tx.money);

    }

});