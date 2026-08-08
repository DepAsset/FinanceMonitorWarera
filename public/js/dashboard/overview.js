const data = await API.dashboard();

document.getElementById("cashCard").innerHTML = `

    <h3>Cash</h3>

    <h1>${data.cash.toLocaleString()}</h1>

`;

document.getElementById("netWorthCard").innerHTML = `

    <h3>Net Worth</h3>

    <h1>Coming Soon</h1>

`;

document.getElementById("inventoryCard").innerHTML = `

    <h3>Resources</h3>

    <h1>${Object.keys(data.inventory).length}</h1>

`;

document.getElementById("syncCard").innerHTML = `

    <h3>Last Sync</h3>

    <small>${new Date(data.generatedAt).toLocaleString()}</small>

`;

window.dashboardData = data;