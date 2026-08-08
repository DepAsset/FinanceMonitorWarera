export async function loadDashboard() {

    const response = await fetch("/api/dashboard");

    if (!response.ok) {
        throw new Error("Failed to load dashboard");
    }

    return await response.json();

}