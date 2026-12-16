require('dotenv').config();

const express = require('express');
const mysql = require('mysql2/promise');

const app = express();

app.use(express.json());

//Tietokantayhteys
const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT)
});

app.get('/', (req, res) => {
    res.send('Express toimii');
});

app.get('/book', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM book');
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Tietokantavirhe'
        });
    }
});

//Kirjan lisääminen
app.post('/book', async (req, res) => {
    try {
        const { name, author, isbn } = req.body;

        if (!name || !author || !isbn) {
            return res.status(400).json({
                error: 'Kirjan tiedot puuttuvat'
            });
        }

        const [result] = await db.query(
            'INSERT INTO book (name, author, isbn) VALUES (?, ?, ?)',
            [name, author, isbn]
        );

        res.status(201).json({
            message: 'Kirja lisätty onnistuneesti',
            id_book: result.insertId
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Tietokantavirhe'
        });
    }
});

// Kirjan muokkaaminen
app.put('/book/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { name, author, isbn } = req.body;

        if (!name || !author || !isbn) {
            return res.status(400).json({
                error: 'Kirjan tiedot puuttuvat'
            });
        }

        const [result] = await db.query(
            'UPDATE book SET name = ?, author = ?, isbn = ? WHERE id_book = ?',
            [name, author, isbn, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: 'Kirjaa ei löytynyt'
            });
        }

        res.status(200).json({
            message: 'Kirjan tiedot päivitetty onnistuneesti'
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Tietokantavirhe'
        });
    }
});

// Kirjan poistaminen
app.delete('/book/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await db.query(
            'DELETE FROM book WHERE id_book = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: 'Kirjaa ei löytynyt'
            });
        }

        res.status(200).json({
            message: 'Kirja poistettu onnistuneesti'
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Tietokantavirhe'
        });
    }
});

//Lainaajien hakeminen
app.get('/borrower', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM borrower');
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Tietokantavirhe'
        });
    }
});

// Uuden lainaajan lisääminen
app.post('/borrower', async (req, res) => {
    try {
        const { fname, lname, streetaddress } = req.body;

        if (!fname || !lname || !streetaddress) {
            return res.status(400).json({
                error: 'Lainaajan tiedot puuttuvat'
            });
        }

        const [result] = await db.query(
            'INSERT INTO borrower (fname, lname, streetaddress) VALUES (?, ?, ?)',
            [fname, lname, streetaddress]
        );

        res.status(201).json({
            message: 'Lainaaja lisätty onnistuneesti',
            id_borrower: result.insertId
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Tietokantavirhe'
        });
    }
});

// Lainaajan tietojen muokkaaminen
app.put('/borrower/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { fname, lname, streetaddress } = req.body;

        if (!fname || !lname || !streetaddress) {
            return res.status(400).json({
                error: 'Lainaajan tiedot puuttuvat'
            });
        }

        const [result] = await db.query(
            'UPDATE borrower SET fname = ?, lname = ?, streetaddress = ? WHERE id_borrower = ?',
            [fname, lname, streetaddress, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: 'Lainaajaa ei löytynyt'
            });
        }

        res.status(200).json({
            message: 'Lainaajan tiedot päivitetty onnistuneesti'
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Tietokantavirhe'
        });
    }
});

// Lainaajan poistaminen
app.delete('/borrower/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await db.query(
            'DELETE FROM borrower WHERE id_borrower = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: 'Lainaajaa ei löytynyt'
            });
        }

        res.status(200).json({
            message: 'Lainaaja poistettu onnistuneesti'
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Tietokantavirhe'
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Palvelin käynnissä: http://localhost:${PORT}`);
});