import express from 'express '
import connectDB from "./config/db.js"
import employeeRoutes from "./routes/employees.routes.js"

const app = express()

//connect to database 
connectDB();

//middleware 
app.use(express.json());

//routes 
app.use("/api/v1/employees", employeeRoutes);

app.listen(process.env.PORT, () => {
    console.log(`server is running on port ${process.env.PORT}`);
});