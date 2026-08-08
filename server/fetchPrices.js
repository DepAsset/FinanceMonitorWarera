module.exports = async function fetchPrices() {

    const response = await fetch(
        "https://gateway.warerastats.io/trpc/itemTrading.getPrices?batch=1",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-API-Key": process.env.WARERA_API_KEY
            },
            body: JSON.stringify({
                0: {}
            })
        }
    );

    if(!response.ok){

        throw new Error(await response.text());

    }

    const json = await response.json();

    if(json.error){

        throw new Error(JSON.stringify(json));

    }

    return json.result.data;

};