export default function renderStatCards(data){

document.getElementById("statCards").innerHTML=`

<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

<div class="card bg-base-200 shadow-xl">
<div class="card-body">
<p class="text-sm opacity-70">Cash</p>
<h2 class="text-4xl font-bold">${data.cash.toFixed(2)}</h2>
</div>
</div>

<div class="card bg-base-200 shadow-xl">
<div class="card-body">
<p class="text-sm opacity-70">Resources</p>
<h2 class="text-4xl font-bold">${Object.keys(data.inventory).length}</h2>
</div>
</div>

<div class="card bg-base-200 shadow-xl">
<div class="card-body">
<p class="text-sm opacity-70">Orders</p>
<h2 class="text-4xl font-bold">${data.orders.length}</h2>
</div>
</div>

<div class="card bg-base-200 shadow-xl">
<div class="card-body">
<p class="text-sm opacity-70">Transactions</p>
<h2 class="text-4xl font-bold">${data.history.length}</h2>
</div>
</div>

</div>

`;

}