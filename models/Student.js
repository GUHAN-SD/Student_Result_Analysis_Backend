const mongoose = require('mongoose')

const StudentSchema = new mongoose.Schema({
  regNo    : { type: String, required: true, unique: true },
  name     : { type: String, required: true },
  dept     : { type: String, required: true },
  dob      : { type: String, required: true },
  semester : { type: Number, required: true },
  marks    : { type: Object, default: {} },
  createdAt: { type: String, default: () => new Date().toISOString() },
})

module.exports = mongoose.model('Student', StudentSchema)