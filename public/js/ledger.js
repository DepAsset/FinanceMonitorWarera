import { getLedgerData } from '/js/api.js';
import { formatNumber } from '/js/helpers.js';

let ledgerData = [];
let currentPage = 1;
const rowsPerPage = 15;

document.addEventListener('DOMContentLoaded', async () => {
    ledgerData = await getLedgerData();
    if (!ledgerData) {
        return;
    }

    displayLedger(ledgerData);

    document.getElementById('ledger-search').addEventListener('input', handleSearch);
    document.getElementById('ledger-filter-type').addEventListener('change', handleFilter);
    document.getElementById('ledger-filter-date').addEventListener('change', handleFilter);
});

function displayLedger(data) {
    const tableBody = document.getElementById('ledger-table-body');
    const paginationContainer = document.getElementById('ledger-pagination');
    tableBody.innerHTML = '';
    paginationContainer.innerHTML = '';

    const startIndex = (currentPage - 1) * rowsPerPage;
    const endIndex = startIndex + rowsPerPage;
    const paginatedData = data.slice(startIndex, endIndex);

    paginatedData.forEach(tx => {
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
        const moneyColor = tx.money > 0 ? 'text-green-profit' : 'text-red-loss';
        const row = `
            <tr>
                <td>${tx.id}</td>
                <td><span class="badge ${badgeColor}">${badgeText}</span></td>
                <td>${new Date(tx.date).toLocaleDateString()}</td>
                <td class="${moneyColor}">${formatNumber(tx.money)}</td>
                <td>${tx.item || 'N/A'}</td>
                <td>${tx.quantity ? formatNumber(tx.quantity) : 'N/A'}</td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });

    setupPagination(data.length);
}

function setupPagination(totalRows) {
    const pageCount = Math.ceil(totalRows / rowsPerPage);
    const paginationContainer = document.getElementById('ledger-pagination');
    paginationContainer.classList.add('pagination');

    for (let i = 1; i <= pageCount; i++) {
        const button = document.createElement('button');
        button.innerText = i;
        button.classList.add('pagination-button');
        if (i === currentPage) {
            button.classList.add('active');
        }
        button.addEventListener('click', () => {
            currentPage = i;
            displayLedger(getFilteredData());
        });
        paginationContainer.appendChild(button);
    }
}

function handleSearch(event) {
    currentPage = 1;
    displayLedger(getFilteredData());
}

function handleFilter() {
    currentPage = 1;
    displayLedger(getFilteredData());
}

function getFilteredData() {
    const searchTerm = document.getElementById('ledger-search').value.toLowerCase();
    const typeFilter = document.getElementById('ledger-filter-type').value;
    const dateFilter = document.getElementById('ledger-filter-date').value;

    let filteredData = ledgerData;

    if (searchTerm) {
        filteredData = filteredData.filter(tx =>
            tx.id.toLowerCase().includes(searchTerm) ||
            (tx.item && tx.item.toLowerCase().includes(searchTerm))
        );
    }

    if (typeFilter) {
        filteredData = filteredData.filter(tx => tx.type === typeFilter);
    }

    if (dateFilter) {
        filteredData = filteredData.filter(tx => {
            const txDate = new Date(tx.date).toISOString().split('T')[0];
            return txDate === dateFilter;
        });
    }

    return filteredData;
}
