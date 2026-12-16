import mongoose from "mangoose";
const emploeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true
    },
    department: {
        type: String,
        required: [true, 'Department is required'],


    },
    salary: {
        type: Number,
        required: [true, 'Salary is required'],
        min: 0
    },
})

const Employee = mongoose.model('Employees', employeeSchema)
export default Employee