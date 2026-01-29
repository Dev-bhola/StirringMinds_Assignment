const express=require('express');
const cors=require('cors');
const errorMiddleware = require('./middleware/errorMiddleware');
const app=express();
app.use(cors());
app.use(express.json());
app.use('/api/auth',require('./routes/authRoutes'));
app.use('/api/deals',require('./routes/dealRoutes'));
app.use('/api/claims',require('./routes/claimRoutes'))

app.use(errorMiddleware)

module.exports=app;