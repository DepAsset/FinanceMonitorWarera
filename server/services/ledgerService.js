module.exports=function(state,tx){

    state.ledger ??= [];

    state.ledger.push({

        id:tx._id,

        date:tx.createdAt,

        type:tx.transactionType,

        item:tx.itemCode||null,

        quantity:tx.quantity||0,

        money:tx.money||0

    });

}