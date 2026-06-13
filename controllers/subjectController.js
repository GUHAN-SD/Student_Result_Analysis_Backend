const { SUBJECTS } = require('../data/subjects');

// Get subjects by dept + semester
exports.getSubjects = (req, res) => {
  const { department, semester } = req.query;

  if (!department || !semester)
    return res.status(400).json({ message: 'department and semester required' });

  const subs = SUBJECTS[department]?.[Number(semester)] ?? [];
  res.json(subs);
};

// Add custom subject (admin)
exports.addSubject = (req, res) => {
  const { department, semester, code, name } = req.body;
  if (!department || !semester || !code || !name)
    return res.status(400).json({ message: 'All fields required' });

  // SUBJECTS is static — just return success for now
  res.status(201).json({ code, name, department, semester: Number(semester) });
};