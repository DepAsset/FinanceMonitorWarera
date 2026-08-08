const data = window.dashboardData;

document.getElementById("recentActivity").innerHTML =

    data.history
        .slice(-10)
        .reverse()
        .map(tx => `

            <div class="activity-row">

                <span>${tx.type}</span>

                <small>${tx.date}</small>

            </div>

        `).join("");