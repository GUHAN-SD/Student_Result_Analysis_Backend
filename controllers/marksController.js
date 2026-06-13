const Student = require('../models/Student')

exports.saveMarks = async (req, res) => {
  const { regNo, marks } = req.body
  try {
    const student = await Student.findOneAndUpdate(
      { regNo },
      { $set: { marks: { ...((await Student.findOne({ regNo }))?.marks ?? {}), ...marks } } },
      { new: true }
    )
    if (!student)
      return res.status(404).json({ message: 'Student not found' })
    res.json({ message: 'Marks saved', marks: student.marks })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.getMyMarks = async (req, res) => {
  try {
    const student = await Student.findOne({ regNo: req.user.regNo })
    if (!student)
      return res.status(404).json({ message: 'Not found' })
    res.json({ marks: student.marks, semester: student.semester, dept: student.dept })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.getAnalytics = async (req, res) => {
  try {
    const { dept, semester } = req.query
    const filter = {}
    if (dept)     filter.dept     = dept
    if (semester) filter.semester = Number(semester)

    const students = await Student.find(filter).lean()
    const result = students.map(s => {
      const entries = Object.values(s.marks || {}).filter(
        m => m && m.int !== '' && m.ext !== ''
      )
      const totals = entries.map(m => +m.int + +m.ext)
      const total  = totals.length
      const passed = totals.filter(t => t >= 40).length
      const avg    = total ? (totals.reduce((a, b) => a + b, 0) / total).toFixed(1) : 0
      return {
        regNo: s.regNo, name: s.name,
        dept: s.dept, semester: s.semester,
        total, passed, failed: total - passed, avg
      }
    })
    res.json(result)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}