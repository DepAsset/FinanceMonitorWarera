const { register } = require("./handlers");
const { COUNTRY_ID } = require("./globals");
const { addCash } = require("./cash");

register("donation", (state, tx) => {

    state.stats.donations++;

    if (tx.sellerCountryId === COUNTRY_ID) {

        addCash(state, tx.money);

    }

});