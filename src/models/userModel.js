const { resolve } = require('dns');
const db = require('../config/database.js');
const crypto = require('crypto');
const { rejects } = require('assert');

const User = {
    
    //create user
    create: (name, email, password) => {
        return new Promise((resolve, reject) => {
            db.query(
                'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
                [name, email, password],
                

                (err, result) => {
                    if (err) return reject(error);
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
                    if (error) return reject(error);
                    resolve(result[0]);
                }

            );

        });
    },

    //find by email
    findById: (id) => {
        return new Promise((resolve, reject) => {
            db.query(
                'SELECT id, name, email, password, created_at FROM users WHERE users.id = ?', [id],

                (error, result) => {
                    if (error) return reject(error);
                    resolve(result);
                }
            );
        });
    },

    updateProfile: (uid, name, email) => {
        return new Promise((resolve, reject) => {
            db.query(
                'UPDATE users SET name = ?, email = ? WHERE id = ?', 
                [name, email, uid],
                (error, result) => {
                    if (error) return reject(error);
                    resolve(resolve);
                }
            );
        });
    },

    changePassword: (currentPwd, id) => {
        return new Promise  ((resolve, reject) => {
            db.query(
                'UPDATE users SET password = ? WHERE id = ?',
                [currentPwd, id],
                (error, result) => {
                    console.log('db eror', error);
                    if (error) return reject(error);
                    resolve(result);
                }
            );
        });
    },

    isTokenVerified: (token) =>{
        return new Promise ((resolve, rejects) => {

            const tokenHashed = crypto
            .createHash('sha256')
            .update(token)
            .digest('hex');

            db.query(
                'select id FROM revoked_tokens WHERE token_hash =? AND expires_at > NOW()',
                [tokenHashed],
                (error, result) => {
                    if (error) return rejects(error);
                    resolve(result.length > 0);
                }
            );
        });
    },

    revokeToken: (hashedToken, expiredAt) => {
        return new Promise( (resolve, reject) => {
            db.query (
                'INSERT INTO revoked_tokens (token_hash, expires_at, created_at) VALUES (?, ?, NOW())',
                [hashedToken, expiredAt],
                (error, result) => {
                    if (error) return reject(error);
                    resolve(result);
                }
            );
        });
    }
}

module.exports = User