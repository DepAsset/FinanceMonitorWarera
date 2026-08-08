function addCash(state, amount) {

    state.cash += Number(amount ?? 0);

}

function removeCash(state, amount) {

    state.cash -= Number(amount ?? 0);

}

module.exports = {

    addCash,

    removeCash

};