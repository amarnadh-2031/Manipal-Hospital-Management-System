const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const doctorSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, unique: true, lowercase: true, trim: true, default: '' },
        password: { type: String, default: '' },
        department: { type: String, required: true },
        experience: { type: String, default: '' },
        fee: { type: String, default: '₹500' },
        phone: { type: String, default: '' },
        qualification: { type: String, default: '' },
        bio: { type: String, default: '' },
        isAvailable: { type: Boolean, default: true },
        legacyId: { type: Number }, // maps to frontend doctors.js numeric IDs
    },
    { timestamps: true }
);

// Hash password before saving (if set)
doctorSchema.pre('save', async function (next) {
    if (!this.isModified('password') || !this.password) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

doctorSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('Doctor', doctorSchema);
