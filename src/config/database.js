const mysql = require('mysql2');

const db = mysql.createConnection({
    host : 'localhost',
    user: 'root',
    password: 'root',
    database: 'node_login',
    port: 8889,
    allowPublicKeyRetrieval: true,
    ssl: false,
});

db.connect((err) => {
    if (err) {
        console.log('Database connection faild', err);
        return
    }

    console.log('MYSQL connected');
});

module.exports = db
