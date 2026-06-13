const Student = require('../models/Student')

exports.getAllStudents = async (req, res) => {
  try {
    const { dept, semester } = req.query
    const filter = {}
    if (dept)     filter.dept     = dept
    if (semester) filter.semester = Number(semester)
    const students = await Student.find(filter).lean()
    res.json(students)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.addStudent = async (req, res) => {
  try {
    const exists = await Student.findOne({ regNo: req.body.regNo })
    if (exists)
      return res.status(400).json({ message: 'Register number already exists' })

    const student = await Student.create({
      ...req.body,
      regNo: req.body.regNo.toUpperCase(),
      marks: {},
    })
    res.status(201).json(student)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.updateStudent = async (req, res) => {
  try {
    const student = await Student.findOneAndUpdate(
      { regNo: req.params.regNo },
      { $set: req.body },
      { new: true }
    )
    if (!student)
      return res.status(404).json({ message: 'Not found' })
    res.json(student)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.deleteStudent = async (req, res) => {
  try {
    await Student.findOneAndDelete({ regNo: req.params.regNo })
    res.json({ message: 'Deleted' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}