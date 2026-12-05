const db = require('../config/database.js');

const User = {
    
    //create user
    create: (name, email, password) => {
        return new Promise((resolve, reject) => {
            db.query(
                'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
                [name, email, password],
                

                (err, result) => {
                    if (err) return reject;
                    resolve(result);
                }
            )
        });
    },

    // login user
    login: (email, password) => {
        return new Promise((resolve, reject) => {
            db.query(
                'SELECT * FROM users WHERE email = ?', [email],

                (error, result) => {
                    if (error) return reject;
                    resolve(result[0]);
                }

            );

        });
    },

    //find by email
    findById: (id) => {
        return new Promise((resolve, reject) => {
            db.query(
                'SELECT id, name, email, created_at FROM users WHERE users.id = ?', [id],

                (error, result) => {
                    if (error) return error;
                    resolve(result);
                }
            );
        });
    }
}

module.exports = User