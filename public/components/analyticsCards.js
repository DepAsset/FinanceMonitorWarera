export default function renderAnalyticsCards(data){

const s=data.statistics;

document.getElementById("analyticsCards").innerHTML=`

<div class="grid grid-cols-2 gap-6">

<div class="card bg-base-200 shadow-xl">
<div class="card-body">
<p class="text-sm opacity-70">Income</p>
<h2 class="text-3xl font-bold text-success">${s.income.toFixed(2)}</h2>
</div>
</div>

<div class="card bg-base-200 shadow-xl">
<div class="card-body">
<p class="text-sm opacity-70">Expenses</p>
<h2 class="text-3xl font-bold text-error">${s.expenses.toFixed(2)}</h2>
</div>
</div>

<div class="card bg-base-200 shadow-xl">
<div class="card-body">
<p class="text-sm opacity-70">Donations</p>
<h2 class="text-3xl font-bold">${s.donations.toFixed(2)}</h2>
</div>
</div>

<div class="card bg-base-200 shadow-xl">
<div class="card-body">
<p class="text-sm opacity-70">Transfers</p>
<h2 class="text-3xl font-bold">${s.transfers.toFixed(2)}</h2>
</div>
</div>

</div>

`;

}