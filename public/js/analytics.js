import { getAnalyticsData } from '/js/api.js';
import { formatNumber } from '/js/helpers.js';

document.addEventListener('DOMContentLoaded', async () => {
    const data = await getAnalyticsData();
    if (!data) {
        return;
    }

    // Populate Analytics Panels
    document.getElementById('total-donations-panel').innerHTML = createStatPanel('Total Donations', formatNumber(data.donations.count), `Total Value: ${formatNumber(data.donations.totalValue)}`);
    document.getElementById('total-trades-panel').innerHTML = createStatPanel('Total Trades', formatNumber(data.trades.count), `Total Value: ${formatNumber(data.trades.totalValue)}`);
    document.getElementById('total-transfers-panel').innerHTML = createStatPanel('Total Transfers', formatNumber(data.transfers.count), `Total Value: ${formatNumber(data.transfers.totalValue)}`);
    document.getElementById('most-traded-panel').innerHTML = createStatPanel('Most Traded', data.statistics.mostTraded.item, `Quantity: ${formatNumber(data.statistics.mostTraded.quantity)}`);
    document.getElementById('largest-donation-panel').innerHTML = createStatPanel('Largest Donation', formatNumber(data.statistics.largestDonation.amount), `From: ${data.statistics.largestDonation.from}`);
    document.getElementById('daily-activity-panel').innerHTML = createStatPanel('Daily Activity', formatNumber(data.statistics.dailyActivity.count), `Avg Value: ${formatNumber(data.statistics.dailyActivity.avgValue)}`);

    function createStatPanel(title, value, subtitle) {
        return `
            <div class="stat-panel__info">
                <span class="stat-panel__title">${title}</span>
                <span class="stat-panel__value">${value}</span>
                <span class="stat-panel__subtitle">${subtitle}</span>
            </div>
        `;
    }

    // Initialize Charts
    const donationsVsTradesCtx = document.getElementById('donations-vs-trades-chart').getContext('2d');
    new Chart(donationsVsTradesCtx, {
        type: 'bar',
        data: {
            labels: ['Donations', 'Trades', 'Transfers'],
            datasets: [{
                label: 'Transaction Count',
                data: [data.donations.count, data.trades.count, data.transfers.count],
                backgroundColor: [ 'rgba(80, 200, 120, 0.7)', 'rgba(65, 105, 225, 0.7)', 'rgba(136, 146, 176, 0.7)' ],
                borderColor: [ 'var(--color-emerald)', 'var(--color-blue-royal)', 'var(--color-steel)' ],
                borderWidth: 1,
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false },
            },
            scales: {
                y: {
                    ticks: { color: 'var(--color-steel)' },
                    grid: { color: 'rgba(136, 146, 176, 0.2)' }
                },
                x: {
                    ticks: { color: 'var(--color-steel)' },
                    grid: { display: false }
                }
            }
        }
    });

    const transactionVolumeCtx = document.getElementById('transaction-volume-chart').getContext('2d');
    new Chart(transactionVolumeCtx, {
        type: 'line',
        data: {
            labels: data.statistics.transactionVolume.labels,
            datasets: [{
                label: 'Transaction Volume',
                data: data.statistics.transactionVolume.data,
                borderColor: 'var(--color-gold)',
                backgroundColor: 'rgba(255, 200, 44, 0.1)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false },
            },
            scales: {
                y: {
                    ticks: { color: 'var(--color-steel)' },
                    grid: { color: 'rgba(136, 146, 176, 0.2)' }
                },
                x: {
                    ticks: { color: 'var(--color-steel)' },
                    grid: { display: false }
                }
            }
        }
    });
});
