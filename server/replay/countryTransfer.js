const { register } = require("./handlers");

register("countryMoneyTransfer", (state, tx) => {

    state.stats.transfers++;

});