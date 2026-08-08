require("dotenv").config();
const {
    download
} = require("../server/services/transactionDownloader");
(async () => {
    try {
        await download();
    }
    catch (e) {
        console.error(e);
        process.exit(1);
    }
})();