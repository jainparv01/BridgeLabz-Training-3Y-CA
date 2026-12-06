// Q3: Library Management System (Classes + Objects)
class Book {
  constructor(title, author, ISBN, isIssued = false) {
    this.title = title;
    this.author = author;
    this.ISBN = ISBN;
    this.isIssued = isIssued;
  }

  issueBook() {
    if (this.isIssued) return false;
    this.isIssued = true;
    return true;
  }

  returnBook() {
    if (!this.isIssued) return false;
    this.isIssued = false;
    return true;
  }
}

const books = [
  new Book("The Alchemist", "Paulo Coelho", "9780061122415"),
  new Book("Wings of Fire", "A. P. J. Abdul Kalam", "9788173711466"),
  new Book("Atomic Habits", "James Clear", "9780735211292", true),
  new Book("The Guide", "R. K. Narayan", "9780143039648")
];

function renderAvailableBooks() {
  const list = document.getElementById("available-books");
  list.replaceChildren();
  const availableBooks = books.filter(book => !book.isIssued);
  availableBooks.forEach(book => {
    const item = document.createElement("li");
    item.textContent = `${book.title} — ${book.author} (ISBN: ${book.ISBN})`;
    list.appendChild(item);
  });
  if (availableBooks.length === 0) list.textContent = "No books are currently available.";
}

document.getElementById("show-books").addEventListener("click", renderAvailableBooks);
document.getElementById("issue-form").addEventListener("submit", event => {
  event.preventDefault();
  const isbn = document.getElementById("book-isbn").value.trim();
  const book = books.find(item => item.ISBN === isbn);
  const message = document.getElementById("library-message");

  if (!book) {
    message.textContent = "No book found with that ISBN.";
    message.className = "message error";
  } else if (!book.issueBook()) {
    message.textContent = "This book has already been issued.";
    message.className = "message error";
  } else {
    message.textContent = `Successfully issued: ${book.title}`;
    message.className = "message success";
    renderAvailableBooks();
  }
});
renderAvailableBooks();
