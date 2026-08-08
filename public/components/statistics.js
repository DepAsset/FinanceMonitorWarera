import {state} from "../js/state.js";

export default function(){

const s = state.dashboard.statistics;
const inventory = state.dashboard.inventory;

document.getElementById("statistics").innerHTML=`

<div class="card bg-base-100 shadow">

<div class="card-body">

<h2 class="card-title">

Statistics

</h2>

<div class="flex justify-between border-b py-3">
<span>Country</span>
<b>${s.country}</b>
</div>

<div class="flex justify-between border-b py-3">
<span>Resources</span>
<b>${inventory.length}</b>
</div>

<div class="flex justify-between border-b py-3">
<span>Total Items</span>
<b>${inventory.reduce((a,b)=>a+b.quantity,0).toLocaleString()}</b>
</div>

<div class="flex justify-between border-b py-3">
<span>Last Updated</span>
<b>${new Date(s.updated).toLocaleTimeString()}</b>
</div>

<div class="flex justify-between py-3">
<span>Status</span>
<b class="text-success">Online</b>
</div>

</div>

</div>

`;

}