export default function(){

document.getElementById("navbar").innerHTML=`

<div class="navbar bg-base-100 shadow-lg">

<div class="flex-1">

<a class="text-3xl font-bold">

🇮🇳 India Finance Ministry

</a>

</div>

<div class="flex gap-3">

<input
class="input input-bordered"
placeholder="Search Resource">

<button
id="syncBtn"
class="btn btn-primary">

Sync Database

</button>

<button
id="refreshBtn"
class="btn btn-success">

↻ Refresh

</button>

Refresh

</button>

</div>

</div>

`;

}