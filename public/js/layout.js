document.addEventListener('DOMContentLoaded', () => {
    const sidebarContainer = document.getElementById('sidebar-container');
    const navbarContainer = document.getElementById('navbar-container');
    const mainContent = document.getElementById('main-content');

    const toggleSidebar = () => {
        const sidebar = document.getElementById('sidebar');
        const navbar = document.querySelector('.navbar');
        sidebar.classList.toggle('sidebar-collapsed');

        if (sidebar.classList.contains('sidebar-collapsed')) {
            mainContent.style.marginLeft = '6rem';
            navbar.style.left = '6rem';
        } else {
            mainContent.style.marginLeft = '16rem';
            navbar.style.left = '16rem';
        }
    };

    // Fetch and load sidebar
    fetch('/components/sidebar.html')
        .then(response => response.text())
        .then(data => {
            sidebarContainer.innerHTML = data;
            document.getElementById('sidebar-toggle').addEventListener('click', toggleSidebar);
        });

    // Fetch and load navbar
    fetch('/components/navbar.html')
        .then(response => response.text())
        .then(data => {
            navbarContainer.innerHTML = data;
            document.getElementById('sidebar-toggle-main').addEventListener('click', toggleSidebar);
        });

    // Hash-based routing
    const loadPage = async () => {
        const hash = window.location.hash.substring(1) || 'dashboard';
        const pageUrl = `/pages/${hash}.html`;
        const scriptUrl = `/js/${hash}.js`;

        try {
            const response = await fetch(pageUrl);
            if (!response.ok) {
                mainContent.innerHTML = '<p>Page not found</p>';
                return;
            }
            mainContent.innerHTML = await response.text();

            // Remove old script
            const oldScript = document.getElementById('page-script');
            if (oldScript) {
                oldScript.remove();
            }

            // Add new script
            const script = document.createElement('script');
            script.id = 'page-script';
            script.src = scriptUrl;
            script.type = 'module';
            document.body.appendChild(script);

        } catch (error) {
            console.error('Failed to load page:', error);
            mainContent.innerHTML = '<p>Error loading page</p>';
        }
    };

    window.addEventListener('hashchange', loadPage);
    loadPage(); // Load initial page
});
