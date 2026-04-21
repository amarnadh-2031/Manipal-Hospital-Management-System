require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const Doctor = require('./models/Doctor');
const Department = require('./models/Department');
const User = require('./models/User');

// ─── Seed Data ────────────────────────────────────────────────────────────────

const departments = [
    { name: 'Cardiology', description: 'Heart and cardiovascular care', icon: '❤️' },
    { name: 'Cardiothoracic Surgery', description: 'Heart and chest surgery', icon: '🫀' },
    { name: 'Neurology', description: 'Brain and nervous system disorders', icon: '🧠' },
    { name: 'Neurosurgery', description: 'Surgical treatment of neurological conditions', icon: '🧠' },
    { name: 'Orthopedics', description: 'Bone, joint, and muscle care', icon: '🦴' },
    { name: 'ENT', description: 'Ear, Nose and Throat', icon: '👂' },
    { name: 'Pulmonology', description: 'Lung and respiratory care', icon: '🫁' },
    { name: 'Medical Oncology', description: 'Cancer treatment and care', icon: '🎗️' },
    { name: 'General Medicine', description: 'Primary and general healthcare', icon: '🩺' },
    { name: 'Endocrinology', description: 'Hormones and metabolic disorders', icon: '🔬' },
    { name: 'Emergency Medicine', description: '24/7 emergency and trauma care', icon: '🚑' },
    { name: 'Anaesthesiology', description: 'Anesthesia and pain management', icon: '💉' },
    { name: 'Gynecology', description: "Women's health and maternity care", icon: '👩‍⚕️' },
    { name: 'General Surgery', description: 'General surgical procedures', icon: '🔪' },
];

const doctors = [
    { legacyId: 1, name: 'Dr. N. Murali Krishna', department: 'Cardiology', experience: '37 Years', fee: '₹500' },
    { legacyId: 2, name: 'Dr. K. Srinivasa Babu', department: 'Cardiothoracic Surgery', experience: '25 Years', fee: '₹500' },
    { legacyId: 3, name: 'Dr. Vuppu Ravikanth', department: 'Neurosurgery', experience: '15 Years', fee: '₹450' },
    { legacyId: 4, name: 'Dr. Ravi Teja', department: 'Neurosurgery', experience: '12 Years', fee: '₹400' },
    { legacyId: 5, name: 'Dr. P. S. N. Murthy', department: 'ENT', experience: '22 Years', fee: '₹400' },
    { legacyId: 6, name: 'Dr. Venkata Krishna Sandeep', department: 'ENT', experience: '10 Years', fee: '₹350' },
    { legacyId: 7, name: 'Dr. N. Jagadeesh', department: 'Orthopedics', experience: '20 Years', fee: '₹450' },
    { legacyId: 8, name: 'Dr. G. V. Reddy', department: 'Orthopedics', experience: '18 Years', fee: '₹450' },
    { legacyId: 9, name: 'Dr. Durga Naga Raju', department: 'Orthopedics', experience: '16 Years', fee: '₹400' },
    { legacyId: 10, name: 'Dr. G. Uday Kiran', department: 'Pulmonology', experience: '11 Years', fee: '₹450' },
    { legacyId: 11, name: 'Dr. Krishna Reddy Golamari', department: 'Medical Oncology', experience: '14 Years', fee: '₹500' },
    { legacyId: 12, name: 'Dr. G. Krishna Reddy', department: 'Medical Oncology', experience: '13 Years', fee: '₹500' },
    { legacyId: 13, name: 'Dr. Sravan Kumar Bodepudi', department: 'Medical Oncology', experience: '12 Years', fee: '₹450' },
    { legacyId: 14, name: 'Dr. Ch. Manoj Kumar', department: 'General Medicine', experience: '15 Years', fee: '₹350' },
    { legacyId: 15, name: 'Dr. Ganguri Murali Krishna', department: 'Endocrinology', experience: '14 Years', fee: '₹450' },
    { legacyId: 16, name: 'Dr. Bhogadi Srinivasan', department: 'Emergency Medicine', experience: '10 Years', fee: '₹300' },
    { legacyId: 17, name: 'Dr. Sagar Vemuri', department: 'Anaesthesiology', experience: '12 Years', fee: '₹300' },
    { legacyId: 18, name: 'Dr. Bharathi', department: 'Anaesthesiology', experience: '9 Years', fee: '₹300' },
    { legacyId: 19, name: 'Dr. Lakshmi Priya', department: 'Gynecology', experience: '15 Years', fee: '₹400' },
    { legacyId: 20, name: 'Dr. Ramesh Babu', department: 'General Surgery', experience: '17 Years', fee: '₹450' },
    { legacyId: 21, name: 'Dr. Praveen Kumar', department: 'General Medicine', experience: '12 Years', fee: '₹350' },
    { legacyId: 22, name: 'Dr. Sandeep Varma', department: 'Neurology', experience: '13 Years', fee: '₹450' },
    { legacyId: 23, name: 'Dr. Anil Kumar', department: 'Cardiology', experience: '14 Years', fee: '₹450' },
    { legacyId: 24, name: 'Dr. Rajesh Babu', department: 'Orthopedics', experience: '11 Years', fee: '₹400' },
    { legacyId: 25, name: 'Dr. Mahesh Reddy', department: 'Pulmonology', experience: '9 Years', fee: '₹350' },
    { legacyId: 26, name: 'Dr. Priya Reddy', department: 'Gynecology', experience: '8 Years', fee: '₹350' },
    { legacyId: 27, name: 'Dr. Naveen Kumar', department: 'ENT', experience: '7 Years', fee: '₹300' },
    { legacyId: 28, name: 'Dr. Sunil Kumar', department: 'Cardiology', experience: '10 Years', fee: '₹400' },
    { legacyId: 29, name: 'Dr. Karthik Reddy', department: 'Neurology', experience: '9 Years', fee: '₹350' },
    { legacyId: 30, name: 'Dr. Deepthi', department: 'Endocrinology', experience: '8 Years', fee: '₹350' },
    { legacyId: 31, name: 'Dr. Harsha Vardhan', department: 'Emergency Medicine', experience: '10 Years', fee: '₹300' },
    { legacyId: 32, name: 'Dr. Raghavendra', department: 'General Surgery', experience: '13 Years', fee: '₹400' },
    { legacyId: 33, name: 'Dr. Srilatha', department: 'Gynecology', experience: '11 Years', fee: '₹350' },
    { legacyId: 34, name: 'Dr. Naresh', department: 'Pulmonology', experience: '10 Years', fee: '₹350' },
    { legacyId: 35, name: 'Dr. Sai Kiran', department: 'Orthopedics', experience: '9 Years', fee: '₹350' },
    { legacyId: 36, name: 'Dr. Pavan Kumar', department: 'Cardiology', experience: '8 Years', fee: '₹350' },
    { legacyId: 37, name: 'Dr. Anusha', department: 'ENT', experience: '6 Years', fee: '₹300' },
    { legacyId: 38, name: 'Dr. Kiran Kumar', department: 'Neurology', experience: '10 Years', fee: '₹350' },
    { legacyId: 39, name: 'Dr. Sandhya', department: 'General Medicine', experience: '9 Years', fee: '₹300' },
    { legacyId: 40, name: 'Dr. Rohit', department: 'Emergency Medicine', experience: '7 Years', fee: '₹300' },
];

// Default admin / receptionist accounts
const defaultUsers = [
    { name: 'Admin', email: 'admin@manipal.com', password: 'admin123', role: 'admin' },
    { name: 'Receptionist', email: 'reception@manipal.com', password: 'reception123', role: 'receptionist' },
];

// ─── Seeder ───────────────────────────────────────────────────────────────────
const seed = async () => {
    try {
        await connectDB();

        const action = process.argv[2];

        if (action === '--destroy') {
            await Promise.all([
                Doctor.deleteMany(),
                Department.deleteMany(),
                User.deleteMany({ role: { $in: ['admin', 'receptionist'] } }),
            ]);
            console.log('🗑️  Data destroyed');
        } else {
            // Seed departments
            await Department.deleteMany();
            await Department.insertMany(departments);
            console.log(`✅ Seeded ${departments.length} departments`);

            // Seed doctors (with a shared default password)
            await Doctor.deleteMany();
            const defaultDocPass = await bcrypt.hash('doctor123', 10);
            const doctorDocs = doctors.map((d) => ({
                ...d,
                email: `doctor${d.legacyId}@manipal.com`,
                password: defaultDocPass,
            }));
            await Doctor.insertMany(doctorDocs);
            console.log(`✅ Seeded ${doctors.length} doctors`);

            // Seed default admin + receptionist
            for (const u of defaultUsers) {
                const exists = await User.findOne({ email: u.email });
                if (!exists) {
                    await User.create(u);
                    console.log(`✅ Created ${u.role} account: ${u.email}`);
                } else {
                    console.log(`ℹ️  ${u.role} account already exists: ${u.email}`);
                }
            }
        }

        console.log('\n🎉 Seed complete!');
        console.log('─────────────────────────────────');
        console.log('Default accounts:');
        console.log('  Admin       → admin@manipal.com       / admin123');
        console.log('  Receptionist→ reception@manipal.com   / reception123');
        console.log('  Doctor 1    → doctor1@manipal.com     / doctor123');
        console.log('  (Patient accounts created via /api/auth/signup)');
        console.log('─────────────────────────────────');
        process.exit(0);
    } catch (err) {
        console.error('❌ Seed error:', err.message);
        process.exit(1);
    }
};

seed();
