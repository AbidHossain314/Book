document.addEventListener('DOMContentLoaded', () => {
    setupNavigation();
});

function setupNavigation() {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || 'null');

    const navLinks = document.getElementById('nav-links');
    if (!navLinks) return;

    if (token && user) {
        navLinks.innerHTML = `
      <a href="/">Browse</a>
      <a href="/sell.html">Sell a Book</a>
      <span style="color: rgba(255,255,255,0.7); margin-left: 1rem;">Hi, ${user.username}</span>
      <a href="#" id="logout-btn" class="glass btn btn-primary" style="margin-left: 1rem; padding: 0.5rem 1rem;">Logout</a>
    `;

        document.getElementById('logout-btn').addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login.html';
        });
    } else {
        navLinks.innerHTML = `
      <a href="/">Browse</a>
      <a href="/login.html" class="glass btn btn-primary" style="padding: 0.5rem 1rem;">Login</a>
      <a href="/signup.html" class="glass btn btn-accent" style="padding: 0.5rem 1rem;">Sign Up</a>
    `;
    }
}

// Utility wrapper for API calls
async function apiFetch(endpoint, options = {}) {
    const token = localStorage.getItem('token');

    let headers = {
        ...options.headers
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    // Only set default Content-Type if it's not FormData
    if (!(options.body instanceof FormData)) {
        headers['Content-Type'] = headers['Content-Type'] || 'application/json';
    }

    const response = await fetch('/api' + endpoint, {
        ...options,
        headers
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Something went wrong');
    return data;
}
