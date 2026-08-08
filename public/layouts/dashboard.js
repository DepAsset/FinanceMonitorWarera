export default function () {

return `

<div class="min-h-screen bg-base-300">

<nav class="navbar bg-base-100 shadow-lg px-6">

<div class="flex-1">
<a class="text-3xl font-bold">
🇮🇳 WarEra Finance Ministry
</a>
</div>

<div class="flex gap-3">

<button
id="syncBtn"
class="btn btn-primary">
Sync Database
</button>

<button
id="refreshBtn"
class="btn btn-success">
Refresh
</button>

</div>

</nav>

<div class="max-w-7xl mx-auto p-6 space-y-8">

<div id="statCards"></div>

<div class="grid lg:grid-cols-3 gap-6">

<div class="lg:col-span-2">

<div id="treasuryChart"></div>

<div class="mt-6" id="inventoryTable"></div>

<div class="mt-6" id="ordersTable"></div>

<div class="mt-6" id="transactionsTable"></div>

<div class="mt-6" id="ledgerTable"></div>

</div>

<div class="space-y-6">

<div id="analyticsCards"></div>

<div id="treasurySummary"></div>

<div id="statistics"></div>

<div id="resourcePie"></div>

<div id="activityFeed"></div>

</div>

</div>

</div>

`;

}