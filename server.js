import express from "express";
import cors from "cors";
import { getStudents, saveStudents } from "./db.js";

const app = express();

app.use(cors());
app.use(express.json());

// View all students
app.get("/students", (req, res) => {
    res.json(getStudents());
});

// Add student
app.post("/students", (req, res) => {
    const students = getStudents();

    const { name, email, department, year } = req.body;

    if (!name || !email || !department || !year) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    if (students.some(s => s.email === email)) {
        return res.status(409).json({
            message: "Email already exists"
        });
    }

    const student = {
        id: Date.now(),
        name,
        email,
        department,
        year
    };

    students.push(student);
    saveStudents(students);

    res.status(201).json({
        message: "Student added successfully",
        student
    });
});

// Search student
app.get("/students/:id", (req, res) => {
    const students = getStudents();

    const student = students.find(
        s => s.id === Number(req.params.id)
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
});

// Update student
app.put("/students/:id", (req, res) => {
    const students = getStudents();

    const index = students.findIndex(
        s => s.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const { name, email, department, year } = req.body;

    if (!name || !email || !department || !year) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    if (students.some(s =>
        s.email === email && s.id !== Number(req.params.id)
    )) {
        return res.status(409).json({
            message: "Email already exists"
        });
    }

    students[index] = {
        id: Number(req.params.id),
        name,
        email,
        department,
        year
    };

    saveStudents(students);

    res.json({
        message: "Student updated successfully",
        student: students[index]
    });
});

// Delete student
app.delete("/students/:id", (req, res) => {
    const students = getStudents();

    const filtered = students.filter(
        s => s.id !== Number(req.params.id)
    );

    if (filtered.length === students.length) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    saveStudents(filtered);

    res.json({
        message: "Student deleted successfully"
    });
});

// Start server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});