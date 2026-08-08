export async function getDashboardData() {
    try {
        const response = await fetch('/api/dashboard');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
        return null;
    }
}

export async function getInventoryData() {
    try {
        const response = await fetch('/api/inventory');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Failed to fetch inventory data:', error);
        return null;
    }
}

export async function getLedgerData() {
    try {
        const response = await fetch('/api/ledger');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Failed to fetch ledger data:', error);
        return null;
    }
}

export async function getAnalyticsData() {
    try {
        const response = await fetch('/api/analytics');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Failed to fetch analytics data:', error);
        return null;
    }
}
