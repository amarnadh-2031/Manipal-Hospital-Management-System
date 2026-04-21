require('dotenv').config();
const express    = require('express');
const cors       = require('cors');
const jwt        = require('jsonwebtoken');
const bcrypt     = require('bcryptjs');
const { Sequelize, DataTypes, Op } = require('sequelize');

const app = express();
const JWT_SECRET = process.env.JWT_SECRET || 'manipal_hospital_secret_2026';

// ─── CORS ─────────────────────────────────────────────────────────────────────
app.use(cors({ origin: ['http://localhost:5173','http://localhost:5174','http://localhost:3000'], credentials: true }));
app.use(express.json());

// ═══════════════════════════════════════════════════════════════════════════════
// SEQUELIZE + MYSQL CONNECTION
// ═══════════════════════════════════════════════════════════════════════════════
const sequelize = new Sequelize(
  process.env.DB_NAME || 'manipal_hospital',
  process.env.DB_USER || 'root',
  process.env.DB_PASS || '',
  {
    host:    process.env.DB_HOST || 'localhost',
    port:    parseInt(process.env.DB_PORT) || 3306,
    dialect: 'mysql',
    logging: false,
  }
);

// ═══════════════════════════════════════════════════════════════════════════════
// MODELS
// ═══════════════════════════════════════════════════════════════════════════════

const User = sequelize.define('User', {
  id:          { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name:        { type: DataTypes.STRING(100), allowNull: false },
  email:       { type: DataTypes.STRING(150), allowNull: false, unique: true },
  password:    { type: DataTypes.STRING(255), allowNull: false },
  role:        { type: DataTypes.ENUM('patient','receptionist','admin'), defaultValue: 'patient' },
  phone:       { type: DataTypes.STRING(20), defaultValue: '' },
  address:     { type: DataTypes.STRING(255), defaultValue: '' },
  bloodGroup:  { type: DataTypes.STRING(10), defaultValue: '' },
  gender:      { type: DataTypes.ENUM('Male','Female','Other',''), defaultValue: '' },
  isActive:    { type: DataTypes.BOOLEAN, defaultValue: true },
}, { tableName: 'users' });

const Doctor = sequelize.define('Doctor', {
  id:            { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  legacyId:      { type: DataTypes.INTEGER },
  name:          { type: DataTypes.STRING(100), allowNull: false },
  email:         { type: DataTypes.STRING(150), unique: true },
  password:      { type: DataTypes.STRING(255), defaultValue: '' },
  department:    { type: DataTypes.STRING(100), allowNull: false },
  experience:    { type: DataTypes.STRING(50), defaultValue: '' },
  fee:           { type: DataTypes.STRING(20), defaultValue: '₹500' },
  phone:         { type: DataTypes.STRING(20), defaultValue: '' },
  qualification: { type: DataTypes.STRING(200), defaultValue: '' },
  bio:           { type: DataTypes.TEXT, defaultValue: '' },
  isAvailable:   { type: DataTypes.BOOLEAN, defaultValue: true },
}, { tableName: 'doctors' });

const Appointment = sequelize.define('Appointment', {
  id:           { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  patientId:    { type: DataTypes.INTEGER, allowNull: false },
  patientName:  { type: DataTypes.STRING(100), allowNull: false },
  patientEmail: { type: DataTypes.STRING(150), defaultValue: '' },
  doctorId:     { type: DataTypes.INTEGER },
  doctorName:   { type: DataTypes.STRING(100), allowNull: false },
  department:   { type: DataTypes.STRING(100), defaultValue: '' },
  fee:          { type: DataTypes.STRING(20), defaultValue: '' },
  date:         { type: DataTypes.STRING(20), allowNull: false },
  time:         { type: DataTypes.STRING(20), allowNull: false },
  status:       { type: DataTypes.ENUM('Pending','Approved','Cancelled','Doctor Not Available','Completed'), defaultValue: 'Pending' },
  notes:        { type: DataTypes.TEXT, defaultValue: '' },
  prescription: { type: DataTypes.TEXT, defaultValue: '' },
}, { tableName: 'appointments' });

const Department = sequelize.define('Department', {
  id:          { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name:        { type: DataTypes.STRING(100), allowNull: false, unique: true },
  description: { type: DataTypes.STRING(255), defaultValue: '' },
  icon:        { type: DataTypes.STRING(10), defaultValue: '🏥' },
  isActive:    { type: DataTypes.BOOLEAN, defaultValue: true },
}, { tableName: 'departments' });

const MedicalRecord = sequelize.define('MedicalRecord', {
  id:           { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  patientId:    { type: DataTypes.INTEGER, allowNull: false },
  patientName:  { type: DataTypes.STRING(100), allowNull: false },
  doctorId:     { type: DataTypes.INTEGER, allowNull: false },
  doctorName:   { type: DataTypes.STRING(100), allowNull: false },
  appointmentId:{ type: DataTypes.INTEGER },
  diagnosis:    { type: DataTypes.TEXT, allowNull: false },
  prescription: { type: DataTypes.TEXT, defaultValue: '' },
  labResults:   { type: DataTypes.TEXT, defaultValue: '' },
  notes:        { type: DataTypes.TEXT, defaultValue: '' },
  followUpDate: { type: DataTypes.STRING(30), defaultValue: '' },
}, { tableName: 'medical_records' });

// ═══════════════════════════════════════════════════════════════════════════════
// SEED DATA
// ═══════════════════════════════════════════════════════════════════════════════
const DOCTORS_SEED = [
  { legacyId:1,  name:'Dr. N. Murali Krishna',       department:'Cardiology',           experience:'37 Years', fee:'₹500' },
  { legacyId:2,  name:'Dr. K. Srinivasa Babu',       department:'Cardiothoracic Surgery',experience:'25 Years', fee:'₹500' },
  { legacyId:3,  name:'Dr. Vuppu Ravikanth',         department:'Neurosurgery',         experience:'15 Years', fee:'₹450' },
  { legacyId:4,  name:'Dr. Ravi Teja',               department:'Neurosurgery',         experience:'12 Years', fee:'₹400' },
  { legacyId:5,  name:'Dr. P. S. N. Murthy',         department:'ENT',                  experience:'22 Years', fee:'₹400' },
  { legacyId:6,  name:'Dr. Venkata Krishna Sandeep', department:'ENT',                  experience:'10 Years', fee:'₹350' },
  { legacyId:7,  name:'Dr. N. Jagadeesh',            department:'Orthopedics',          experience:'20 Years', fee:'₹450' },
  { legacyId:8,  name:'Dr. G. V. Reddy',             department:'Orthopedics',          experience:'18 Years', fee:'₹450' },
  { legacyId:9,  name:'Dr. Durga Naga Raju',         department:'Orthopedics',          experience:'16 Years', fee:'₹400' },
  { legacyId:10, name:'Dr. G. Uday Kiran',           department:'Pulmonology',          experience:'11 Years', fee:'₹450' },
  { legacyId:11, name:'Dr. Krishna Reddy Golamari',  department:'Medical Oncology',     experience:'14 Years', fee:'₹500' },
  { legacyId:12, name:'Dr. G. Krishna Reddy',        department:'Medical Oncology',     experience:'13 Years', fee:'₹500' },
  { legacyId:13, name:'Dr. Sravan Kumar Bodepudi',   department:'Medical Oncology',     experience:'12 Years', fee:'₹450' },
  { legacyId:14, name:'Dr. Ch. Manoj Kumar',         department:'General Medicine',     experience:'15 Years', fee:'₹350' },
  { legacyId:15, name:'Dr. Ganguri Murali Krishna',  department:'Endocrinology',        experience:'14 Years', fee:'₹450' },
  { legacyId:16, name:'Dr. Bhogadi Srinivasan',      department:'Emergency Medicine',   experience:'10 Years', fee:'₹300' },
  { legacyId:17, name:'Dr. Sagar Vemuri',            department:'Anaesthesiology',      experience:'12 Years', fee:'₹300' },
  { legacyId:18, name:'Dr. Bharathi',                department:'Anaesthesiology',      experience:'9 Years',  fee:'₹300' },
  { legacyId:19, name:'Dr. Lakshmi Priya',           department:'Gynecology',           experience:'15 Years', fee:'₹400' },
  { legacyId:20, name:'Dr. Ramesh Babu',             department:'General Surgery',      experience:'17 Years', fee:'₹450' },
  { legacyId:21, name:'Dr. Praveen Kumar',           department:'General Medicine',     experience:'12 Years', fee:'₹350' },
  { legacyId:22, name:'Dr. Sandeep Varma',           department:'Neurology',            experience:'13 Years', fee:'₹450' },
  { legacyId:23, name:'Dr. Anil Kumar',              department:'Cardiology',           experience:'14 Years', fee:'₹450' },
  { legacyId:24, name:'Dr. Rajesh Babu',             department:'Orthopedics',          experience:'11 Years', fee:'₹400' },
  { legacyId:25, name:'Dr. Mahesh Reddy',            department:'Pulmonology',          experience:'9 Years',  fee:'₹350' },
  { legacyId:26, name:'Dr. Priya Reddy',             department:'Gynecology',           experience:'8 Years',  fee:'₹350' },
  { legacyId:27, name:'Dr. Naveen Kumar',            department:'ENT',                  experience:'7 Years',  fee:'₹300' },
  { legacyId:28, name:'Dr. Sunil Kumar',             department:'Cardiology',           experience:'10 Years', fee:'₹400' },
  { legacyId:29, name:'Dr. Karthik Reddy',           department:'Neurology',            experience:'9 Years',  fee:'₹350' },
  { legacyId:30, name:'Dr. Deepthi',                 department:'Endocrinology',        experience:'8 Years',  fee:'₹350' },
  { legacyId:31, name:'Dr. Harsha Vardhan',          department:'Emergency Medicine',   experience:'10 Years', fee:'₹300' },
  { legacyId:32, name:'Dr. Raghavendra',             department:'General Surgery',      experience:'13 Years', fee:'₹400' },
  { legacyId:33, name:'Dr. Srilatha',                department:'Gynecology',           experience:'11 Years', fee:'₹350' },
  { legacyId:34, name:'Dr. Naresh',                  department:'Pulmonology',          experience:'10 Years', fee:'₹350' },
  { legacyId:35, name:'Dr. Sai Kiran',               department:'Orthopedics',          experience:'9 Years',  fee:'₹350' },
  { legacyId:36, name:'Dr. Pavan Kumar',             department:'Cardiology',           experience:'8 Years',  fee:'₹350' },
  { legacyId:37, name:'Dr. Anusha',                  department:'ENT',                  experience:'6 Years',  fee:'₹300' },
  { legacyId:38, name:'Dr. Kiran Kumar',             department:'Neurology',            experience:'10 Years', fee:'₹350' },
  { legacyId:39, name:'Dr. Sandhya',                 department:'General Medicine',     experience:'9 Years',  fee:'₹300' },
  { legacyId:40, name:'Dr. Rohit',                   department:'Emergency Medicine',   experience:'7 Years',  fee:'₹300' },
];

const DEPT_SEED = [
  { name:'Cardiology',            description:'Heart and cardiovascular care',              icon:'❤️' },
  { name:'Cardiothoracic Surgery',description:'Heart and chest surgery',                   icon:'🫀' },
  { name:'Neurology',             description:'Brain and nervous system disorders',         icon:'🧠' },
  { name:'Neurosurgery',          description:'Surgical treatment of neurological conditions', icon:'🧠' },
  { name:'Orthopedics',           description:'Bone, joint, and muscle care',              icon:'🦴' },
  { name:'ENT',                   description:'Ear, Nose and Throat',                      icon:'👂' },
  { name:'Pulmonology',           description:'Lung and respiratory care',                 icon:'🫁' },
  { name:'Medical Oncology',      description:'Cancer treatment and care',                 icon:'🎗️' },
  { name:'General Medicine',      description:'Primary and general healthcare',            icon:'🩺' },
  { name:'Endocrinology',         description:'Hormonal and metabolic disorders',          icon:'🔬' },
  { name:'Emergency Medicine',    description:'24/7 emergency and trauma care',            icon:'🚑' },
  { name:'Anaesthesiology',       description:'Anesthesia and pain management',           icon:'💉' },
  { name:'Gynecology',            description:"Women's health and maternity care",         icon:'👩‍⚕️' },
  { name:'General Surgery',       description:'General surgical procedures',               icon:'🔪' },
];

// ═══════════════════════════════════════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════════════════════════════════════
const genToken = (id, role, name, email) =>
  jwt.sign({ id, role, name, email }, JWT_SECRET, { expiresIn: '7d' });

const protect = (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer '))
    return res.status(401).json({ success: false, message: 'Not authorized – no token' });
  try { req.user = jwt.verify(auth.split(' ')[1], JWT_SECRET); next(); }
  catch { res.status(401).json({ success: false, message: 'Not authorized – invalid token' }); }
};

const authorize = (...roles) => (req, res, next) =>
  roles.includes(req.user.role) ? next()
    : res.status(403).json({ success: false, message: `Role '${req.user.role}' not authorized` });

const safeUser = (u) => { const { password, ...rest } = u.toJSON ? u.toJSON() : u; return rest; };
const safeDoc  = (d) => { const { password, ...rest } = d.toJSON ? d.toJSON() : d; return rest; };

// ─── Health ───────────────────────────────────────────────────────────────────
app.get('/api/health', (_, res) =>
  res.json({ success: true, message: '🏥 Manipal Hospital API – MySQL mode', timestamp: new Date() })
);

// ═══════════════════════════════════════════════════════════════════════════════
// AUTH
// ═══════════════════════════════════════════════════════════════════════════════

// Signup – patient
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ success: false, message: 'name, email and password required' });
    if (await User.findOne({ where: { email } }))
      return res.status(400).json({ success: false, message: 'Email already registered' });
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed, role: 'patient' });
    const token = genToken(user.id, user.role, user.name, user.email);
    res.status(201).json({ success: true, token, user: safeUser(user) });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

// Login – patient / receptionist / admin
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password, role } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ success: false, message: 'Invalid credentials' });
    if (role && user.role !== role)
      return res.status(403).json({ success: false, message: `Account role is '${user.role}', not '${role}'` });
    if (!await bcrypt.compare(password, user.password))
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    const token = genToken(user.id, user.role, user.name, user.email);
    res.json({ success: true, token, user: safeUser(user) });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

// Doctor login
app.post('/api/auth/doctor-login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const doc = await Doctor.findOne({ where: { email } });
    if (!doc) return res.status(401).json({ success: false, message: 'Invalid credentials' });
    if (!await bcrypt.compare(password, doc.password))
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    const token = genToken(doc.id, 'doctor', doc.name, doc.email);
    res.json({ success: true, token, user: { ...safeDoc(doc), role: 'doctor', doctorId: doc.id, doctorName: doc.name } });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

// Me
app.get('/api/auth/me', protect, async (req, res) => {
  try {
    if (req.user.role === 'doctor') {
      const doc = await Doctor.findByPk(req.user.id);
      if (!doc) return res.status(404).json({ success: false, message: 'Doctor not found' });
      return res.json({ success: true, user: { ...safeDoc(doc), role: 'doctor' } });
    }
    const user = await User.findByPk(req.user.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, user: safeUser(user) });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

// ═══════════════════════════════════════════════════════════════════════════════
// APPOINTMENTS
// ═══════════════════════════════════════════════════════════════════════════════

app.post('/api/appointments', protect, authorize('patient'), async (req, res) => {
  try {
    const { doctorName, doctorId, department, date, time, fee, patientName } = req.body;
    if (!doctorName || !date || !time)
      return res.status(400).json({ success: false, message: 'doctorName, date, and time required' });
    const appt = await Appointment.create({
      patientId: req.user.id, patientName: patientName || req.user.name,
      patientEmail: req.user.email, doctorId: doctorId || null,
      doctorName, department: department||'', fee: fee||'', date, time, status: 'Pending',
    });
    res.status(201).json({ success: true, appointment: appt });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

app.get('/api/appointments/my', protect, authorize('patient'), async (req, res) => {
  try {
    const list = await Appointment.findAll({ where: { patientId: req.user.id }, order: [['createdAt','DESC']] });
    res.json({ success: true, count: list.length, appointments: list });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

app.get('/api/appointments/doctor', protect, authorize('doctor'), async (req, res) => {
  try {
    const list = await Appointment.findAll({ where: { doctorId: req.user.id, status: 'Approved' }, order: [['date','ASC']] });
    res.json({ success: true, count: list.length, appointments: list });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

app.get('/api/appointments', protect, authorize('receptionist','admin'), async (req, res) => {
  try {
    const list = await Appointment.findAll({ order: [['createdAt','DESC']] });
    res.json({ success: true, count: list.length, appointments: list });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

const setStatus = (status, roles) => async (req, res) => {
  try {
    const appt = await Appointment.findByPk(req.params.id);
    if (!appt) return res.status(404).json({ success: false, message: 'Appointment not found' });
    if (req.user.role === 'patient' && appt.patientId !== req.user.id)
      return res.status(403).json({ success: false, message: 'Not authorized' });
    appt.status = status; await appt.save();
    res.json({ success: true, appointment: appt });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};

app.put('/api/appointments/:id/approve',    protect, authorize('receptionist','admin'), setStatus('Approved'));
app.put('/api/appointments/:id/cancel',     protect, authorize('receptionist','admin','patient'), setStatus('Cancelled'));
app.put('/api/appointments/:id/no-vacancy', protect, authorize('receptionist','admin'), setStatus('Doctor Not Available'));
app.put('/api/appointments/:id/complete',   protect, authorize('doctor'), setStatus('Completed'));
app.put('/api/appointments/:id/prescription', protect, authorize('doctor'), async (req, res) => {
  try {
    const appt = await Appointment.findByPk(req.params.id);
    if (!appt) return res.status(404).json({ success: false, message: 'Appointment not found' });
    appt.prescription = req.body.prescription||''; appt.notes = req.body.notes||''; await appt.save();
    res.json({ success: true, appointment: appt });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});
app.delete('/api/appointments/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const n = await Appointment.destroy({ where: { id: req.params.id } });
    if (!n) return res.status(404).json({ success: false, message: 'Appointment not found' });
    res.json({ success: true, message: 'Appointment deleted' });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

// ═══════════════════════════════════════════════════════════════════════════════
// DOCTORS
// ═══════════════════════════════════════════════════════════════════════════════

app.get('/api/doctors', async (req, res) => {
  try {
    const where = req.query.department ? { department: req.query.department } : {};
    const docs = await Doctor.findAll({ where, attributes: { exclude: ['password'] }, order: [['name','ASC']] });
    res.json({ success: true, count: docs.length, doctors: docs });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

app.get('/api/doctors/:id', async (req, res) => {
  try {
    const doc = await Doctor.findByPk(req.params.id, { attributes: { exclude: ['password'] } });
    if (!doc) return res.status(404).json({ success: false, message: 'Doctor not found' });
    res.json({ success: true, doctor: doc });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

app.post('/api/doctors', protect, authorize('admin'), async (req, res) => {
  try {
    const { name, department, email, password, experience, fee, phone, qualification, bio } = req.body;
    if (!name || !department) return res.status(400).json({ success: false, message: 'name and department required' });
    const hashed = password ? await bcrypt.hash(password, 10) : '';
    const doc = await Doctor.create({ name, email:email||'', password:hashed, department, experience:experience||'', fee:fee||'₹500', phone:phone||'', qualification:qualification||'', bio:bio||'' });
    res.status(201).json({ success: true, doctor: safeDoc(doc) });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

app.put('/api/doctors/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const doc = await Doctor.findByPk(req.params.id);
    if (!doc) return res.status(404).json({ success: false, message: 'Doctor not found' });
    ['name','email','department','experience','fee','phone','qualification','bio','isAvailable'].forEach(f => { if (req.body[f] !== undefined) doc[f] = req.body[f]; });
    await doc.save();
    res.json({ success: true, doctor: safeDoc(doc) });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

app.delete('/api/doctors/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const n = await Doctor.destroy({ where: { id: req.params.id } });
    if (!n) return res.status(404).json({ success: false, message: 'Doctor not found' });
    res.json({ success: true, message: 'Doctor removed' });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

// ═══════════════════════════════════════════════════════════════════════════════
// ADMIN
// ═══════════════════════════════════════════════════════════════════════════════

app.get('/api/admin/stats', protect, authorize('admin'), async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const [totalDoctors, totalPatients, totalAppointments, todayAppointments, availableDoctors, totalDepartments] = await Promise.all([
      Doctor.count(), User.count({ where: { role: 'patient' } }),
      Appointment.count(), Appointment.count({ where: { date: today, status: { [Op.notIn]: ['Cancelled','Doctor Not Available'] } } }),
      Doctor.count({ where: { isAvailable: true } }), Department.count(),
    ]);
    const approved = await Appointment.findAll({ where: { status: { [Op.in]: ['Approved','Completed'] } } });
    const revenue = approved.reduce((s, a) => s + parseInt((a.fee||'₹0').replace('₹','') || 0, 10), 0);
    res.json({ success: true, stats: { totalDoctors, totalPatients, totalAppointments, todayAppointments, availableDoctors, totalDepartments, revenue } });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

app.get('/api/admin/patients', protect, authorize('admin'), async (req, res) => {
  try {
    const patients = await User.findAll({ where: { role: 'patient' }, attributes: { exclude: ['password'] }, order: [['createdAt','DESC']] });
    res.json({ success: true, count: patients.length, patients });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

app.put('/api/admin/patients/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const user = await User.findOne({ where: { id: req.params.id, role: 'patient' } });
    if (!user) return res.status(404).json({ success: false, message: 'Patient not found' });
    ['name','phone','address','bloodGroup','gender'].forEach(f => { if (req.body[f] !== undefined) user[f] = req.body[f]; });
    await user.save(); res.json({ success: true, patient: safeUser(user) });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

app.delete('/api/admin/patients/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const n = await User.destroy({ where: { id: req.params.id, role: 'patient' } });
    if (!n) return res.status(404).json({ success: false, message: 'Patient not found' });
    res.json({ success: true, message: 'Patient removed' });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

app.get('/api/admin/departments', async (_, res) => {
  try {
    const depts = await Department.findAll({ where: { isActive: true }, order: [['name','ASC']] });
    res.json({ success: true, count: depts.length, departments: depts });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

app.post('/api/admin/departments', protect, authorize('admin'), async (req, res) => {
  try {
    const { name, description, icon } = req.body;
    if (!name) return res.status(400).json({ success: false, message: 'name required' });
    const dept = await Department.create({ name, description:description||'', icon:icon||'🏥' });
    res.status(201).json({ success: true, department: dept });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

// ═══════════════════════════════════════════════════════════════════════════════
// MEDICAL RECORDS
// ═══════════════════════════════════════════════════════════════════════════════

app.post('/api/records', protect, authorize('doctor'), async (req, res) => {
  try {
    const { patientId, patientName, appointmentId, diagnosis, prescription, labResults, notes, followUpDate } = req.body;
    if (!patientId || !patientName || !diagnosis) return res.status(400).json({ success: false, message: 'patientId, patientName, diagnosis required' });
    const rec = await MedicalRecord.create({ patientId, patientName, doctorId: req.user.id, doctorName: req.user.name, appointmentId:appointmentId||null, diagnosis, prescription:prescription||'', labResults:labResults||'', notes:notes||'', followUpDate:followUpDate||'' });
    res.status(201).json({ success: true, record: rec });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

app.get('/api/records/doctor', protect, authorize('doctor'), async (req, res) => {
  try {
    const records = await MedicalRecord.findAll({ where: { doctorId: req.user.id }, order: [['createdAt','DESC']] });
    res.json({ success: true, count: records.length, records });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

app.get('/api/records/patient/:patientId', protect, authorize('patient','doctor','admin'), async (req, res) => {
  try {
    if (req.user.role === 'patient' && String(req.user.id) !== String(req.params.patientId))
      return res.status(403).json({ success: false, message: 'Not authorized' });
    const records = await MedicalRecord.findAll({ where: { patientId: req.params.patientId }, order: [['createdAt','DESC']] });
    res.json({ success: true, count: records.length, records });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

app.put('/api/records/:id', protect, authorize('doctor'), async (req, res) => {
  try {
    const rec = await MedicalRecord.findOne({ where: { id: req.params.id, doctorId: req.user.id } });
    if (!rec) return res.status(404).json({ success: false, message: 'Record not found' });
    ['diagnosis','prescription','labResults','notes','followUpDate'].forEach(f => { if (req.body[f] !== undefined) rec[f] = req.body[f]; });
    await rec.save(); res.json({ success: true, record: rec });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

// 404
app.use((req, res) => res.status(404).json({ success: false, message: `${req.originalUrl} not found` }));

// ═══════════════════════════════════════════════════════════════════════════════
// DATABASE SYNC + SEED + START
// ═══════════════════════════════════════════════════════════════════════════════
async function startServer() {
  try {
    // 1. Test connection
    await sequelize.authenticate();
    console.log('✅ MySQL connected successfully');

    // 2. Sync all tables (create if not exists)
    await sequelize.sync({ alter: true });
    console.log('✅ All MySQL tables synced');

    // 3. Seed departments (if empty)
    const deptCount = await Department.count();
    if (deptCount === 0) {
      await Department.bulkCreate(DEPT_SEED);
      console.log(`✅ Seeded ${DEPT_SEED.length} departments`);
    }

    // 4. Seed doctors (if empty)
    const docCount = await Doctor.count();
    if (docCount === 0) {
      const docPass = await bcrypt.hash('doctor123', 10);
      await Doctor.bulkCreate(DOCTORS_SEED.map((d, i) => ({
        ...d,
        email: `doctor${d.legacyId}@manipal.com`,
        password: docPass,
      })));
      console.log(`✅ Seeded 40 doctors`);
    }

    // 5. Seed admin + receptionist (if not exists)
    const adminExists = await User.findOne({ where: { email: 'admin@manipal.com' } });
    if (!adminExists) {
      await User.create({ name:'Admin', email:'admin@manipal.com', password: await bcrypt.hash('admin123',10), role:'admin' });
      console.log('✅ Admin account created');
    }
    const recepExists = await User.findOne({ where: { email: 'reception@manipal.com' } });
    if (!recepExists) {
      await User.create({ name:'Receptionist', email:'reception@manipal.com', password: await bcrypt.hash('reception123',10), role:'receptionist' });
      console.log('✅ Receptionist account created');
    }

    // 6. Start Express
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log('');
      console.log('╔════════════════════════════════════════════════════╗');
      console.log('║   🏥  Manipal Hospital API Server                  ║');
      console.log(`║   🚀  Running at http://localhost:${PORT}             ║`);
      console.log('║   🗄️   Database: MySQL (manipal_hospital)          ║');
      console.log('╠════════════════════════════════════════════════════╣');
      console.log('║  Admin       → admin@manipal.com / admin123        ║');
      console.log('║  Receptionist→ reception@manipal.com / recep123    ║');
      console.log('║  Doctor N    → doctorN@manipal.com / doctor123     ║');
      console.log('╚════════════════════════════════════════════════════╝');
    });
  } catch (err) {
    console.error('❌ Server startup failed:', err.message);
    console.error('');
    console.error('👉 Common fixes:');
    console.error('   1. Make sure MySQL service is running');
    console.error('   2. Check DB_PASS in .env matches your MySQL root password');
    console.error('   3. Create the database: CREATE DATABASE manipal_hospital;');
    process.exit(1);
  }
}

startServer();
module.exports = app;
