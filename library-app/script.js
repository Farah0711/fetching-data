async function fetchBooks() {
  const res = await fetch("/books");
  const books = await res.json();
  const list = document.getElementById("book-list");
  list.innerHTML = ""; // Clear previous list

  books.map(book => {
    const div = document.createElement("div");
    div.innerHTML = `
      <h3>${book.title}</h3>
      <p>Author: ${book.author}</p>
      <p>Year: ${book.year}</p>
      <p>ID: ${book._id}</p>
      <hr/>
    `;
    list.appendChild(div);
  });
}

fetchBooks();