require('dotenv').config();

console.log(
    'JWT SECRET LOADED:',
    Boolean(process.env.JWT_SECRET)
);

const express = require('express');
const app = express();

//midleware to parse the JSON body
app.use(express.json());

const authRoute = require('./routes/authRoutes');

app.use('/api/auth', authRoute);

app.listen(3000, () => {
    console.log('Server running on port 3000');
});

