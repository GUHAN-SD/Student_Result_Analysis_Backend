const jwt     = require('jsonwebtoken')
const Student = require('../models/Student')
const fs      = require('fs')
const path    = require('path')

const ADMIN = path.join(__dirname, '../data/admin.json')
const read  = (file) => JSON.parse(fs.readFileSync(file, 'utf-8'))
const token = (payload) => jwt.sign(payload, process.env.JWT_SECRET || 'secret123', { expiresIn: '1d' })

// Student login → regNo + dob
exports.studentLogin = async (req, res) => {
  const { regNo, dob } = req.body
  if (!regNo || !dob)
    return res.status(400).json({ message: 'Register number and DOB required' })

  try {
    const student = await Student.findOne({
      regNo: regNo.trim().toUpperCase(),
      dob  : dob.trim()
    })
    if (!student)
      return res.status(401).json({ message: 'Invalid register number or date of birth' })

    res.json({
      token   : token({ regNo: student.regNo, role: 'student' }),
      role    : 'student',
      name    : student.name,
      regNo   : student.regNo,
      dept    : student.dept,
      semester: student.semester,
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// Admin login → username + password (still file-based)
exports.adminLogin = (req, res) => {
  const { username, password } = req.body
  const admins = read(ADMIN)
  const admin  = admins.find(a => a.username === username && a.password === password)
  if (!admin)
    return res.status(401).json({ message: 'Invalid credentials' })

  res.json({ token: token({ username, role: 'admin' }), role: 'admin', name: admin.name })
}