const handlers = {};

function register(type, handler) {

    handlers[type] = handler;

}

function get(type) {

    return handlers[type];

}

module.exports = {
    register,
    get
};