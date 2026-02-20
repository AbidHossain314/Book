document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = '/login.html';
        return;
    }

    const sellForm = document.getElementById('sell-form');
    const errorMsg = document.getElementById('error-msg');

    sellForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const btn = sellForm.querySelector('button');
        btn.textContent = 'Listing...';
        btn.disabled = true;

        try {
            const formData = new FormData();
            formData.append('title', document.getElementById('title').value);
            formData.append('author', document.getElementById('author').value);
            formData.append('price', document.getElementById('price').value);
            formData.append('condition', document.getElementById('condition').value);
            formData.append('description', document.getElementById('description').value);
            formData.append('image', document.getElementById('image').files[0]);

            // Since apiFetch defaults to application/json, we pass FormData as body and it handles it
            const response = await fetch('/api/books', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                body: formData
            });

            const data = await response.json();
            if (!response.ok) throw new Error(data.message || 'Error creating listing');

            window.location.href = `/book.html?id=${data._id}`;
        } catch (err) {
            errorMsg.textContent = err.message;
            errorMsg.style.display = 'block';
            btn.textContent = 'List for Sale';
            btn.disabled = false;
        }
    });
});
