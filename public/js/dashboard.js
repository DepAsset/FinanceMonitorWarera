import { getDashboardData } from '/js/api.js';
import { formatNumber, animateCountUp } from '/js/helpers.js';

document.addEventListener('DOMContentLoaded', async () => {
    const data = await getDashboardData();
    if (!data) {
        return;
    }

    // Populate Stat Panels
    animateCountUp(document.getElementById('cash-value'), data.cash);
    document.getElementById('net-worth-value').textContent = 'N/A'; // Or calculate if possible
    document.getElementById('inventory-value').textContent = 'N/A'; // Or calculate if possible
    animateCountUp(document.getElementById('resource-types-value'), Object.keys(data.inventory).length);

    // Initialize Charts
    const transactionTypesCtx = document.getElementById('transaction-types-chart').getContext('2d');
    const donations = data.ledger.filter(tx => tx.type === 'donation').length;
    const trades = data.ledger.filter(tx => tx.type === 'trading').length;
    
    new Chart(transactionTypesCtx, {
        type: 'doughnut',
        data: {
            labels: ['Donations', 'Trades'],
            datasets: [{
                data: [donations, trades],
                backgroundColor: [ 'rgba(80, 200, 120, 0.7)', 'rgba(65, 105, 225, 0.7)' ],
                borderColor: [ 'var(--color-emerald)', 'var(--color-blue-royal)' ],
                borderWidth: 2,
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: 'var(--color-steel)',
                        font: { size: 14 }
                    }
                },
            }
        }
    });

    // Populate Activity Feed
    const activityFeed = document.getElementById('activity-feed');
    const recentTransactions = data.ledger.slice(-5).reverse();
    let activityHtml = '<ul class="timeline">';
    recentTransactions.forEach(tx => {
        let icon, badgeColor, badgeText;
        switch (tx.type) {
            case 'donation':
                icon = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-gift"><path d="M20 12v4H4v-4"/><path d="m18 8-2-4H8L6 8"/><path d="M4 12v8h16v-8Z"/><path d="M12 12v8"/><path d="M12 3v4"/></svg>';
                badgeColor = 'badge--donation';
                badgeText = 'Donation';
                break;
            case 'trading':
                icon = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-repeat"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>';
                badgeColor = 'badge--trade';
                badgeText = 'Trade';
                break;
            default:
                icon = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right-left"><path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/></svg>';
                badgeColor = 'badge--default';
                badgeText = tx.type;
        }

        activityHtml += `
            <li class="timeline-item">
                <div class="timeline-icon">${icon}</div>
                <div class="timeline-content">
                    <span class="timeline-description">Transaction from ${new Date(tx.date).toLocaleString()}</span>
                    <span class="badge ${badgeColor}">${badgeText}</span>
                </div>
                <div class="timeline-amount ${tx.money > 0 ? 'text-green-profit' : 'text-red-loss'}">
                    ${formatNumber(tx.money)}
                </div>
            </li>`;
    });
    activityHtml += '</ul>';
    activityFeed.innerHTML = activityHtml;
});
