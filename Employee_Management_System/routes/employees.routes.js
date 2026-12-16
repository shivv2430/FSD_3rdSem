import express from "express"
import { createEmployee, deleteEmployee, getEmployeeById, getEmployees, updateEmployee } from "../controllers/employee.js"

const router = express.Router()
router.get("/", getEmployees)
router.post("/", createEmployee)
router.get("/:id", getEmployeeById)
router.put("/:id", updateEmployee)
router.delete("/:id", deleteEmployee)

export default router