import {state} from "../js/state.js";

const f=n=>Number(n||0).toLocaleString(undefined,{
maximumFractionDigits:2
});

export default function(){

const s=state.dashboard.summary;

document.getElementById("treasurySummary").innerHTML=`

<div class="stats shadow w-full">

<div class="stat">
<div class="stat-title">Cash</div>
<div class="stat-value">🪙 ${f(s.cash)}</div>
</div>

<div class="stat">
<div class="stat-title">Inventory Value</div>
<div class="stat-value">🪙 ${f(s.inventoryValue)}</div>
</div>

<div class="stat">
<div class="stat-title">Market Orders</div>
<div class="stat-value">🪙 ${f(s.ordersValue||0)}</div>
</div>

<div class="stat">
<div class="stat-title">Net Worth</div>
<div class="stat-value text-success">🪙 ${f(s.netWorth)}</div>
</div>

</div>

`;

}