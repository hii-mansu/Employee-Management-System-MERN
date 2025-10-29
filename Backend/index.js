import express from 'express';
import cors from 'cors';
import authRouter from './routes/auth.js';
import departmentRoute from './routes/department.js'
import employeeRoute from './routes/employee.js'
import salaryRoute from './routes/salary.js'
import leaveRoute from './routes//leave.js'
import dashboardRoute from './routes/dashboard.js'
import dbConnect from './database/db.js';



dbConnect();

const app = express();
const PORT = process.env.PORT || 5000

app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Backend is running ✅");
});

app.use('/api/auth', authRouter);
app.use('/api/department', departmentRoute);
app.use('/api/employee', employeeRoute);
app.use('/api/salary', salaryRoute);
app.use('/api/leave', leaveRoute);
app.use('/api/dashboard', dashboardRoute);

app.listen(PORT, ()=>{
    console.log(`App listening on port ${PORT}`);
})