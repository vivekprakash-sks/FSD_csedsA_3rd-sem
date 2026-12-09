// STEP 1: Import Modules
const express = require('express');
const mongoose = require('mongoose');

// STEP 2: Create Express App
const app = express();

// STEP 3: Middleware
app.use(express.json());

// STEP 4: Connect MongoDB
mongoose.connect('mongodb://localhost:27017/studentDB')
    .then(() => console.log('MongoDB connected'))
    .catch((err) => console.log('MongoDB error:', err.message));

// STEP 5: Create Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String
});

// STEP 6: Create Student Model
const Student = mongoose.model('Student', studentSchema, 'students');

// STEP 7: Home Route
app.get('/', (req, res) => {
    res.send('Welcome to Student Management App!');
});

// STEP 8: Get All Students
app.get('/students', async(req, res) => {
    const students = await Student.find();
    res.json(students);
});

// STEP 9: Get Single Student
app.get('/students/:id', async(req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.json(student);

    } catch (err) {
        res.status(400).json({
            message: 'Invalid id'
        });
    }
});

// STEP 10: Add New Student
app.post('/students', async(req, res) => {
    try {
        const student = await Student.create(req.body);
        res.status(201).json(student);

    } catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});

// STEP 11: Update Student
app.put('/students/:id', async(req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body, { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.json(student);

    } catch (err) {
        res.status(400).json({
            message: 'Invalid id or data'
        });
    }
});

// STEP 12: Delete Student
app.delete('/students/:id', async(req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.json({
            message: 'Student deleted',
            student
        });

    } catch (err) {
        res.status(400).json({
            message: 'Invalid id'
        });
    }
});

// STEP 13: Start Server
app.listen(5000, () => {
    console.log('Server running on http://localhost:5000');
});