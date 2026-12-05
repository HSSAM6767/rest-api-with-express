const express = require('express');

const app = express();
app.use(express.json());

let students = [
  { id: 1, name: "Harini", department: "Be. CSC" }
];

// GET - View all students
app.get('/students', (req, res) => {
  res.status(200).json(students);
});

// POST - Add a new student
app.post('/students', (req, res) => {
  const newStudent = {
    id: students.length ? students[students.length - 1].id + 1 : 1,
    name: req.body.name,
    department: req.body.department
  };

  if (!newStudent.name || !newStudent.department) {
    return res.status(400).json({ message: "Name and department are required" });
  }

  students.push(newStudent);
  res.status(201).json(newStudent);
});

// PUT - Update student details
app.put('/students/:id', (req, res) => {
  const student = students.find(s => s.id === Number(req.params.id));

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  student.name = req.body.name || student.name;
  student.department = req.body.department || student.department;

  res.status(200).json(student);
});

// DELETE - Delete a student
app.delete('/students/:id', (req, res) => {
  const index = students.findIndex(s => s.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  students.splice(index, 1);
  res.status(200).json({ message: "Student deleted successfully" });
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
