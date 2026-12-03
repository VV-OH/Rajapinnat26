const bookArray = [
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
];

// 2. Tulosta taulun tietotyyppi
console.log(typeof bookArray);

// 3. Tulosta koko bookArray
console.log(bookArray);

// 4. Tulosta bookArrayn ensimmäinen rivi
console.log(bookArray[0]);

// 5. Tulosta bookArrayn ensimmäisen kirjan nimi
console.log(bookArray[0].name);

// 6. Tulosta arrayn rivien määrä
console.log(bookArray.length);

// 7. Tulosta kaikkien kirjojen nimet
bookArray.forEach(book => {
    console.log(book.name);
});