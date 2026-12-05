require('dotenv').config();

const express = require('express');
const app = express();

//midleware to parse the JSON body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const authRoute = require('./routes/authRoutes');
const userRoute = require("./routes/userRoutes")

app.use("/api/users", userRoute);
app.use('/api/auth', authRoute);

app.listen(3000, () => {
    console.log('Server running on port 3000');
});

