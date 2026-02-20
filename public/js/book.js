document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const bookId = urlParams.get('id');

    if (!bookId) {
        document.getElementById('loading').style.display = 'none';
        const errorMsg = document.getElementById('error-msg');
        errorMsg.textContent = 'Book ID not provided.';
        errorMsg.style.display = 'block';
        return;
    }

    fetchBookDetails(bookId);
});

async function fetchBookDetails(id) {
    try {
        const book = await apiFetch(`/books/${id}`);

        document.getElementById('loading').style.display = 'none';
        const container = document.getElementById('book-container');
        container.style.display = 'grid';

        container.innerHTML = `
      <div>
        <img src="${book.imageUrl}" alt="${book.title}" class="book-details-image">
      </div>
      <div class="book-meta">
        <h1>${book.title}</h1>
        ${book.author ? `<div class="author">By ${book.author}</div>` : ''}
        <div class="price">$${book.price.toFixed(2)}</div>
        <div style="margin-bottom: 1.5rem;">
          <span class="book-condition" style="font-size: 1rem; padding: 0.4rem 1rem;">${book.condition} Condition</span>
        </div>
        <div class="desc">${book.description || 'No description provided.'}</div>
        
        <div style="margin-top: auto;">
          <div style="color: rgba(255,255,255,0.7); margin-bottom: 0.5rem; font-size: 0.9rem;">Listed by: ${book.seller.username}</div>
          <button onclick="contactSeller('${book.seller.email}')" class="glass btn btn-accent w-full" style="font-size: 1.1rem; padding: 1rem;">
            Contact Seller
          </button>
        </div>
      </div>
    `;
    } catch (err) {
        document.getElementById('loading').style.display = 'none';
        const errorMsg = document.getElementById('error-msg');
        errorMsg.textContent = err.message || 'Failed to load book.';
        errorMsg.style.display = 'block';
    }
}

function contactSeller(email) {
    window.location.href = \`mailto:\${email}?subject=Interested in your book on Glassbooks\`;
}
