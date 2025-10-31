require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const expensesRoute = require('./routes/expenses');

const app = express();
app.use(express.json());
app.use(cors());

// connect db
connectDB(process.env.MONGO_URI || 'mongodb://localhost:27017/expense-tracker');

app.use('/api/expenses', expensesRoute);

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));