document.addEventListener('DOMContentLoaded', () => {
    fetchBooks();
});

async function fetchBooks() {
    const grid = document.getElementById('books-grid');
    try {
        const books = await apiFetch('/books');

        if (books.length === 0) {
            grid.innerHTML = '<div class="text-center" style="grid-column: 1/-1;">No books available for sale right now.</div>';
            return;
        }

        grid.innerHTML = books.map(book => `
      <a href="/book.html?id=${book._id}" class="glass book-card">
        <div class="book-image-container">
          <img src="${book.imageUrl}" alt="${book.title}" class="book-image">
        </div>
        <h3 class="book-title">${book.title}</h3>
        <div class="book-price">$${book.price.toFixed(2)}</div>
        <div><span class="book-condition">${book.condition}</span></div>
      </a>
    `).join('');
    } catch (err) {
        grid.innerHTML = `<div class="text-center error-msg" style="display:block; grid-column: 1/-1;">Error loading books: ${err.message}</div>`;
    }
}
