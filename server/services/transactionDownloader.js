const fs = require("fs");
const path = require("path");
const COUNTRY = require("../../database/meta/country.json");
const readline = require("readline");

const START_TIME = Date.now();

let REQUESTS = 0;
const SAVED_PARTS = [];
const IDS = new Set();

function drawDashboard(meta, bufferSize, partSize) {

    console.clear();

    const runtime = Math.floor((Date.now() - START_TIME) / 1000);

    console.log("╔════════════════════════════════════════════════════════════════════╗");
    console.log("║              WARERA FINANCE BOOTSTRAP DOWNLOADER                 ║");
    console.log("╠════════════════════════════════════════════════════════════════════╣");
    console.log(`║ Country        : India`);
    console.log(`║ Part           : ${String(meta.page).padStart(5, "0")}`);
    console.log(`║ API Requests   : ${REQUESTS}`);
    console.log(`║ Transactions   : ${meta.downloaded.toLocaleString()}`);
    console.log(`║ Buffer         : ${bufferSize.toLocaleString()} / ${partSize.toLocaleString()}`);
    console.log(`║ Runtime        : ${runtime}s`);
    console.log("╠════════════════════════════════════════════════════════════════════╣");
    console.log("║ Saved Parts                                                 ║");

    if (SAVED_PARTS.length === 0) {
        console.log("║ None                                                        ║");
    } else {
        for (const part of SAVED_PARTS) {
            console.log(`║ ${part.padEnd(59)}║`);
        }
    }

    console.log("╚════════════════════════════════════════════════════════════════════╝");

}


const META_PATH = path.join(
    __dirname,
    "../../database/meta/transactions.json"
);

const OUTPUT_DIR = path.join(
    __dirname,
    "../../database/bootstrap/transactions"
);

function loadMeta() {

    if (!fs.existsSync(META_PATH)) {

        return {

            page: 1,
            cursor: null,
            downloaded: 0,
            finished: false,
            lastRun: null

        };

    }

    return JSON.parse(
        fs.readFileSync(META_PATH, "utf8")
    );

}

function saveMeta(meta) {

    fs.writeFileSync(
        META_PATH,
        JSON.stringify(meta, null, 2)
    );

}

async function fetchPage(cursor = null) {

    const body = {

        countryId: COUNTRY.id,
        limit: 100

    };

    if (cursor)
        body.cursor = cursor;

    const response = await fetch(
        "https://api2.warera.io/trpc/transaction.getPaginatedTransactions?batch=1",
        {

            method: "POST",

            headers: {

                "Content-Type": "application/json",
                "X-API-Key": process.env.BOOTSTRAP_API_KEY

            },

            body: JSON.stringify({

                0: body

            })

        }
    );

    const json = await response.json();

    if (!json[0]?.result?.data)
        throw new Error(JSON.stringify(json, null, 2));

    return json[0].result.data;

}

async function download() {

    const meta = loadMeta();
    if (!fs.existsSync(OUTPUT_DIR)) {
        fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    }
    meta.page ??= 1;
    meta.downloaded ??= 0;
    meta.finished ??= false;
    meta.cursor ??= null;
    let buffer = [];

    const currentPart = path.join(
        OUTPUT_DIR,
        `part-${String(meta.page).padStart(5, "0")}.json`
    );

    if (fs.existsSync(currentPart)) {

        const existing = JSON.parse(
            fs.readFileSync(currentPart, "utf8")
        );

        buffer = existing.items;

        console.log(
            `Resuming part ${meta.page} (${buffer.length} transactions already buffered)`
        );

    }
    const PART_SIZE =
        meta.transactionsPerPart ?? 10000;
    let cursor = meta.cursor;

    while (true) {

        const page = await fetchPage(cursor);

        REQUESTS++;

        buffer.push(...page.items);

        meta.downloaded += page.items.length;
        meta.cursor = page.nextCursor;
        meta.lastRun = new Date().toISOString();

        drawDashboard(
            meta,
            buffer.length,
            PART_SIZE
        );

        if (buffer.length >= PART_SIZE || !page.nextCursor) {

            const file = path.join(
                OUTPUT_DIR,
                `part-${String(meta.page).padStart(5, "0")}.json`
            );

            fs.writeFileSync(
                file,
                JSON.stringify({
                    part: meta.page,
                    createdAt: new Date().toISOString(),
                    count: buffer.length,
                    firstCursor: cursor,
                    nextCursor: page.nextCursor,
                    items: buffer
                }, null, 2)
            );

            SAVED_PARTS.push(
                `✔ part-${String(meta.page).padStart(5, "0")}.json (${buffer.length.toLocaleString()})`
            );

            if (SAVED_PARTS.length > 8) {
                SAVED_PARTS.shift();
            }

            drawDashboard(
                meta,
                buffer.length,
                PART_SIZE
            );
            buffer = [];

            meta.cursor = page.nextCursor;

            meta.page++;

            saveMeta(meta);

        }

        cursor = page.nextCursor;

        meta.cursor = cursor;
        meta.lastRun = new Date().toISOString();

        saveMeta(meta);

        if (!cursor) {

            meta.finished = true;

            saveMeta(meta);

            console.log("Bootstrap download completed.");

            break;

        }

    }

}

module.exports = {

    OUTPUT_DIR,
    loadMeta,
    saveMeta,
    fetchPage,
    download
};