import {state} from "../js/state.js";

export default function(){

const rows=(state.dashboard.transactions||[])

.map(x=>`

<div class="alert">

<div>

<b>${x.type}</b>

<br>

${x.message}

</div>

<span>

${new Date(x.time)

.toLocaleTimeString()}

</span>

</div>

`)

.join("");

document.getElementById("activityFeed").innerHTML=`

<div class="card bg-base-100 shadow">

<div class="card-body">

<h2 class="card-title">

Live Activity

</h2>

<div class="space-y-3">

${rows}

</div>

</div>

</div>

`;

}