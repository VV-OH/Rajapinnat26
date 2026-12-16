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
    res.send('Opintorekisteri toimii!');
});

//---------------
//OPISKELIJA
//---------------

//Kaikkien opiskelijoiden hakeminen
app.get('/opiskelija', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM Opiskelija');
        res.json(rows);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Tietokantavirhe'
        });
    }
});

//Uuden opiskelijan lisääminen
app.post('/opiskelija', async (req, res) => {
    try {
        const { Etunimi, Sukunimi, Osoite, Luokkatunnus } = req.body || {};

        if (!Etunimi || !Sukunimi || !Osoite || !Luokkatunnus) {
            return res.status(400).json({
                error: 'Opiskelijan tiedot puuttuvat'
            });
        }

        const [result] = await db.query(
            `INSERT INTO Opiskelija
            (Etunimi, Sukunimi, Osoite, Luokkatunnus)
            VALUES (?, ?, ?, ?)`,
            [Etunimi, Sukunimi, Osoite, Luokkatunnus]
        );

        res.status(201).json({
            message: 'Opiskelija lisätty onnistuneesti',
            idOpiskelija: result.insertId
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Tietokantavirhe'
        });
    }
});

//Opiskelijan tietojen muokkaaminen
app.put('/opiskelija/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { Etunimi, Sukunimi, Osoite, Luokkatunnus } = req.body || {};

        if (!Etunimi || !Sukunimi || !Osoite || !Luokkatunnus) {
            return res.status(400).json({
                error: 'Opiskelijan tiedot puuttuvat'
            });
        }

        const [result] = await db.query(
            `UPDATE Opiskelija
            SET Etunimi = ?, Sukunimi = ?, Osoite = ?, Luokkatunnus = ?
            WHERE idOpiskelija = ?`,
            [Etunimi, Sukunimi, Osoite, Luokkatunnus, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: 'Opiskelijaa ei löytynyt'
            });
        }

        res.status(200).json({
            message: 'Opiskelijan tiedot päivitetty onnistuneesti'
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Tietokantavirhe'
        });
    }
});

//Opiskelijan poistaminen
app.delete('/opiskelija/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await db.query(
            'DELETE FROM Opiskelija WHERE idOpiskelija = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: 'Opiskelijaa ei löytynyt'
            });
        }

        res.status(200).json({
            message: 'Opiskelija poistettu onnistuneesti'
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Tietokantavirhe'
        });
    }
});

//---------------
//OPINTOJAKSO
//---------------

// Kaikkien opintojaksojen hakeminen
app.get('/opintojakso', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM Opintojakso');
        res.json(rows);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Tietokantavirhe'
        });
    }
});

// Uuden opintojakson lisääminen
app.post('/opintojakso', async (req, res) => {
    try {
        const { Koodi, Laajuus, Nimi } = req.body || {};

        if (!Koodi || !Number.isInteger(Laajuus) ||
            Laajuus < 0 || Laajuus > 127) {
            return res.status(400).json({
                error: 'Opintojakson tiedot puuttuvat tai ovat virheelliset'
            });
        }

        const [result] = await db.query(
            `INSERT INTO Opintojakso
            (Koodi, Laajuus, Nimi)
            VALUES (?, ?, ?)`,
            [Koodi, Laajuus, Nimi ?? null]
        );

        res.status(201).json({
            message: 'Opintojakso lisätty onnistuneesti',
            idOpintojakso: result.insertId
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Tietokantavirhe'
        });
    }
});

// Opintojakson tietojen muokkaaminen
app.put('/opintojakso/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { Koodi, Laajuus, Nimi } = req.body || {};

        if (!Koodi || !Number.isInteger(Laajuus) ||
            Laajuus < 0 || Laajuus > 127) {
            return res.status(400).json({
                error: 'Opintojakson tiedot puuttuvat tai ovat virheelliset'
            });
        }

        const [result] = await db.query(
            `UPDATE Opintojakso
            SET Koodi = ?, Laajuus = ?, Nimi = ?
            WHERE idOpintojakso = ?`,
            [Koodi, Laajuus, Nimi ?? null, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: 'Opintojaksoa ei löytynyt'
            });
        }

        res.status(200).json({
            message: 'Opintojakson tiedot päivitetty onnistuneesti'
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Tietokantavirhe'
        });
    }
});

// Opintojakson poistaminen
app.delete('/opintojakso/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await db.query(
            'DELETE FROM Opintojakso WHERE idOpintojakso = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: 'Opintojaksoa ei löytynyt'
            });
        }

        res.status(200).json({
            message: 'Opintojakso poistettu onnistuneesti'
        });

    } catch (error) {
        console.error(error);

        if (error.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(409).json({
                error: 'Opintojaksoon liittyy arviointeja. Poista arvioinnit ensin.'
            });
        }

        res.status(500).json({
            error: 'Tietokantavirhe'
        });
    }
});

//---------------
//ARVIOINTI
//---------------

// Kaikkien arviointien hakeminen
app.get('/arviointi', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM Arviointi');
        res.json(rows);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Tietokantavirhe'
        });
    }
});

// Uuden arvioinnin lisääminen
app.post('/arviointi', async (req, res) => {
    try {
        const {
            Paivamaara,
            Arvosana,
            idOpiskelija,
            idOpintojakso
        } = req.body || {};

        if (!Paivamaara ||
            !Number.isInteger(Arvosana) ||
            Arvosana < 0 || Arvosana > 5 ||
            !Number.isInteger(idOpiskelija) ||
            !Number.isInteger(idOpintojakso)) {

            return res.status(400).json({
                error: 'Arvioinnin tiedot puuttuvat tai ovat virheelliset'
            });
        }

        const [result] = await db.query(
            `INSERT INTO Arviointi
            (Paivamaara, Arvosana, idOpiskelija, idOpintojakso)
            VALUES (?, ?, ?, ?)`,
            [Paivamaara, Arvosana, idOpiskelija, idOpintojakso]
        );

        res.status(201).json({
            message: 'Arviointi lisätty onnistuneesti',
            idArviointi: result.insertId
        });

    } catch (error) {
        console.error(error);

        if (error.code === 'ER_NO_REFERENCED_ROW_2') {
            return res.status(400).json({
                error: 'Opiskelijaa tai opintojaksoa ei löytynyt'
            });
        }

        res.status(500).json({
            error: 'Tietokantavirhe'
        });
    }
});

// Arvioinnin tietojen muokkaaminen
app.put('/arviointi/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const {
            Paivamaara,
            Arvosana,
            idOpiskelija,
            idOpintojakso
        } = req.body || {};

        if (!Paivamaara ||
            !Number.isInteger(Arvosana) ||
            Arvosana < 0 || Arvosana > 5 ||
            !Number.isInteger(idOpiskelija) ||
            !Number.isInteger(idOpintojakso)) {

            return res.status(400).json({
                error: 'Arvioinnin tiedot puuttuvat tai ovat virheelliset'
            });
        }

        const [result] = await db.query(
            `UPDATE Arviointi
            SET Paivamaara = ?, Arvosana = ?,
                idOpiskelija = ?, idOpintojakso = ?
            WHERE idArviointi = ?`,
            [Paivamaara, Arvosana, idOpiskelija, idOpintojakso, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: 'Arviointia ei löytynyt'
            });
        }

        res.status(200).json({
            message: 'Arvioinnin tiedot päivitetty onnistuneesti'
        });

    } catch (error) {
        console.error(error);

        if (error.code === 'ER_NO_REFERENCED_ROW_2') {
            return res.status(400).json({
                error: 'Opiskelijaa tai opintojaksoa ei löytynyt'
            });
        }

        res.status(500).json({
            error: 'Tietokantavirhe'
        });
    }
});

// Arvioinnin poistaminen
app.delete('/arviointi/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await db.query(
            'DELETE FROM Arviointi WHERE idArviointi = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: 'Arviointia ei löytynyt'
            });
        }

        res.status(200).json({
            message: 'Arviointi poistettu onnistuneesti'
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