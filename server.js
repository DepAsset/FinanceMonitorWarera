require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(express.static(path.join(__dirname, "public")));
const fetchPrices=require("./server/fetchPrices");
const db = require("./server/services/databaseService");

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.post("/api/trpc", async (req, res) => {

    try {

        const { procedure, body = {} } = req.body;

        const response = await fetch(

            `https://api2.warera.io/trpc/${procedure}?batch=1`,

            {

                method: "POST",

                headers: {

                    "Content-Type": "application/json",

                    "X-API-Key": process.env.WARERA_API_KEY

                },

                body: JSON.stringify({

                    0: body

                })

            }

        );

        const data = await response.json();

        res.json(data);

    }

    catch (e) {

        console.error(e);

        res.status(500).json({

            error: e.toString()

        });

    }

});


app.get("/api/prices", async (req, res) => {

    try {

        const prices = await fetchPrices();

        res.json(prices);

    }

    catch (e) {

        console.error(e);

        res.status(500).json({
            error: e.toString()
        });

    }

});

app.get("/api/dashboard", (req, res) => {

    res.json(
        db.dashboard()
    );

});

app.get("/api/inventory", (req, res) => {
    res.json(
        db.inventory()
    );
});

app.get("/api/ledger", (req, res) => {
    res.json(
        db.ledger()
    );
});

app.get("/api/analytics", (req, res) => {
    res.json(
        db.analytics()
    );
});


app.listen(3000, () => {

    console.log("Running on http://localhost:3000");

});