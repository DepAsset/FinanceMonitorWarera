module.exports=function(state){

    const a={

        income:0,
        expenses:0,
        profit:0,
        largestDonation:null,
        largestTrade:null,
        largestWage:null

    };

    for(const t of state.history){

        if(t.transactionType==="donation"){

            a.income+=t.money||0;

            if(!a.largestDonation||t.money>a.largestDonation.money)
                a.largestDonation=t;

        }

        if(t.transactionType==="trading"){

            if(!a.largestTrade||t.money>a.largestTrade.money)
                a.largestTrade=t;

        }

        if(t.transactionType==="wage"){

            a.expenses+=t.money||0;

            if(!a.largestWage||t.money>a.largestWage.money)
                a.largestWage=t;

        }

    }

    a.profit=a.income-a.expenses;

    return a;

}