CREATE DATABASE library;

USE library;

CREATE TABLE book (
    id_book INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    author VARCHAR(255),
    isbn VARCHAR(20)
);

CREATE TABLE borrower (
    fname VARCHAR(40),
    lname VARCHAR(40),
    streetaddress VARCHAR(40),
    id_borrower INT AUTO_INCREMENT PRIMARY KEY
);