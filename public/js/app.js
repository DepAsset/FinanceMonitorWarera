import dashboard from "../layouts/dashboard.js";
import { loadDashboard } from "../api/dashboard.js";
import renderStatCards from "../components/statCards.js";
import renderAnalyticsCards from "../components/analyticsCards.js";
import renderInventoryTable from "../components/inventoryTable.js";

document.getElementById("app").innerHTML = dashboard();

(async () => {

    const data = await loadDashboard();

    renderStatCards(data);
    renderAnalyticsCards(data);
    renderInventoryTable(data);

})();