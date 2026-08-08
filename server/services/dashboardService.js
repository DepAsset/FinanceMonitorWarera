const analytics=require("./analyticsService");

module.exports=function(state){

return{

summary:{

cash:state.cash,

inventoryValue:state.inventoryValue||0,

ordersValue:state.ordersValue||0,

netWorth:

(state.cash||0)+

(state.inventoryValue||0)+

(state.ordersValue||0)

},

inventory:state.inventory,

ledger:state.ledger||[],

analytics:analytics(state),

updated:new Date().toISOString()

};

}