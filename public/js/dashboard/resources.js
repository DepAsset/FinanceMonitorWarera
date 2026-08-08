const data = window.dashboardData;

const top = Object.entries(data.inventory)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

document.getElementById("topResources").innerHTML =

    top.map(([name, qty]) => `

        <div class="resource-row">

            <span>${name}</span>

            <strong>${qty.toLocaleString()}</strong>

        </div>

    `).join("");