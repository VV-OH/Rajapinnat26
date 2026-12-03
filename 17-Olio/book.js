const book = {
    bookArray: [
        {
            id_book: 1,
            name: "Harry Potter ja viisasten kivi",
            author: "J.K. Rowling",
            isbn: "9780747532699"
        },
        {
            id_book: 2,
            name: "Taru sormusten herrasta",
            author: "J.R.R. Tolkien",
            isbn: "9780261102217"
        },
        {
            id_book: 3,
            name: "1984",
            author: "George Orwell",
            isbn: "9780451524935"
        }
    ],


// Tulostaa kaikki kirjat
getAllBooks() {
    console.log(this.bookArray);
},

// Tulostaa yhden kirjan
getOneBook(x) {
    console.log(this.bookArray.find(book => book.id_book === x));
},

// Lisää uuden kirjan
addBook(id_book, name, author, isbn) {
    this.bookArray.push({
        id_book: id_book,
        name: name,
        author: author,
        isbn: isbn
    });
}};

console.log("-------Kaikki kirjat-------");
book.getAllBooks();

console.log("-------Yksi kirja-------");
book.getOneBook(1);

console.log("-------Lisätään uusi kirja-------");
book.addBook(
    4,
    "Tuntematon sotilas",
    "Väinö Linna",
    "9789513190590"
);

book.getAllBooks();