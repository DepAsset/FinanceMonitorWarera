import { getInventoryData } from '/js/api.js';
import { formatNumber } from '/js/helpers.js';

document.addEventListener('DOMContentLoaded', async () => {
    const data = await getInventoryData();
    if (!data) {
        return;
    }

    const tableBody = document.getElementById('inventory-table-body');
    if (!tableBody) return;

    let tableHtml = '';

    // Calculate total for percentage bars
    const totalQuantity = Object.values(data).reduce((sum, quantity) => sum + quantity, 0);

    for (const item in data) {
        const quantity = data[item];
        const percentage = totalQuantity > 0 ? (quantity / totalQuantity) * 100 : 0;

        tableHtml += `
            <tr>
                <td>
                    <div class="resource-cell">
                        <img src="https://media.warera.io/images/items/${item}.png" alt="${item}" class="resource-icon">
                        <span class="resource-name">${item}</span>
                    </div>
                </td>
                <td>${formatNumber(quantity)}</td>
                <td>
                    <div class="progress-bar">
                        <div class="progress-bar__fill" style="width: ${percentage}%;"></div>
                    </div>
                </td>
                <td>
                    <div class="trend-indicator">
                        <!-- Placeholder for trend icon -->
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-minus"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    </div>
                </td>
            </tr>
        `;
    }

    tableBody.innerHTML = tableHtml;
});
