const container = document.querySelector("#book-container");
const bookForm = document.querySelector("#book-form");

// GET: Retrieve and display all books
function loadBooks() {
  fetch("http://localhost:3000/books")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to retrieve books");
      }
      return response.json();
    })
    .then((data) => {
      container.innerHTML = "";

      for (let book of data.rows) {
        const card = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = book.title;

        const author = document.createElement("p");
        author.textContent = book.author;

        const year = document.createElement("p");
        year.textContent = book.year;

        const viewButton = document.createElement("button");
        viewButton.textContent = "View";
        viewButton.addEventListener("click", () => {
          getBookById(book.id);
        });

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => {
          updateBook(book.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => {
          deleteBook(book.id);
        });

        card.appendChild(title);
        card.appendChild(author);
        card.appendChild(year);
        card.appendChild(viewButton);
        card.appendChild(editButton);
        card.appendChild(deleteButton);

        container.appendChild(card);
      }
    })
    .catch((error) => console.error(error.message));
}

// GET: Retrieve one book by ID
function getBookById(id) {
  fetch(`http://localhost:3000/books/${id}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Book not found");
      }
      return response.json();
    })
    .then((data) => {
      const book = data.row;

      alert(`Title: ${book.title}\nAuthor: ${book.author}\nYear: ${book.year}`);
    })
    .catch((error) => alert(error.message));
}

// POST: Add a new book
bookForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const newBook = {
    title: document.querySelector("#title").value,
    author: document.querySelector("#author").value,
    year: Number(document.querySelector("#year").value),
  };

  fetch("http://localhost:3000/books", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newBook),
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to add book");
      }
      return response.json();
    })
    .then((data) => {
      alert(data.message);
      bookForm.reset();
      loadBooks();
    })
    .catch((error) => alert(error.message));
});

// PUT: Update an existing book
function updateBook(id) {
  const title = prompt("Enter new title:");
  if (title === null || title.trim() === "") return;

  const author = prompt("Enter new author:");
  if (author === null || author.trim() === "") return;

  const year = prompt("Enter new publication year:");
  if (year === null || year.trim() === "" || isNaN(Number(year))) return;

  const updatedBook = {
    title: title.trim(),
    author: author.trim(),
    year: Number(year),
  };

  fetch(`http://localhost:3000/books/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedBook),
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to update book");
      }
      return response.json();
    })
    .then((data) => {
      alert(data.message);
      loadBooks();
    })
    .catch((error) => alert(error.message));
}

// DELETE: Delete a book
function deleteBook(id) {
  const confirmation = confirm("Are you sure you want to delete this book?");

  if (!confirmation) return;

  fetch(`http://localhost:3000/books/${id}`, {
    method: "DELETE",
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to delete book");
      }
      return response.json();
    })
    .then((data) => {
      alert(data.message);
      loadBooks();
    })
    .catch((error) => alert(error.message));
}

// Load books when the page opens
loadBooks();
