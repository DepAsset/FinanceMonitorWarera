export default function renderInventoryTable(data){

const inventory = Object.entries(data.inventory);

document.getElementById("inventoryTable").innerHTML = `

<div class="card bg-base-100 shadow-xl">

<div class="card-body">

<h2 class="card-title">

Inventory

</h2>

<div class="overflow-x-auto">

<table class="table table-zebra">

<thead>

<tr>

<th>Resource</th>

<th>Quantity</th>

</tr>

</thead>

<tbody>

${inventory.map(([item,qty])=>`

<tr>

<td>${item}</td>

<td>${Number(qty).toLocaleString()}</td>

</tr>

`).join("")}

</tbody>

</table>

</div>

</div>

</div>

`;

}