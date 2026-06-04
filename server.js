const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/shacses';

mongoose.connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => {
    console.log('Connected to MongoDB');
    console.log('Database:', MONGODB_URI.includes('mongodb+srv') ? 'MongoDB Atlas (Online)' : 'Local MongoDB');
})
.catch(err => {
    console.error('MongoDB connection error:', err);
    console.log('Attempting to use local fallback...');
});

// Enrollment Schema
const enrollmentSchema = new mongoose.Schema({
    id: { type: Number, required: true },
    enrollmentDate: { type: Date, default: Date.now },
    studentInfo: mongoose.Schema.Types.Mixed,
    parentsInfo: mongoose.Schema.Types.Mixed,
    addressInfo: mongoose.Schema.Types.Mixed,
    emergencyContact: mongoose.Schema.Types.Mixed
});

const Enrollment = mongoose.model('Enrollment', enrollmentSchema);

// Helper function to read enrollment data
async function readEnrollments() {
    try {
        const enrollments = await Enrollment.find({});
        return { enrollments };
    } catch (error) {
        console.error('Error reading enrollments:', error);
        return { enrollments: [] };
    }
}

// Helper function to write enrollment data (save single enrollment)
async function saveEnrollment(enrollmentData) {
    try {
        const enrollment = new Enrollment(enrollmentData);
        await enrollment.save();
        return true;
    } catch (error) {
        console.error('Error saving enrollment:', error);
        return false;
    }
}

// Helper function to write all enrollments
async function writeEnrollments(data) {
    try {
        // This is for bulk operations if needed
        return true;
    } catch (error) {
        console.error('Error writing enrollments:', error);
        return false;
    }
}

// Save enrollment data
app.post('/api/enroll', async (req, res) => {
    try {
        const enrollmentData = req.body;
        
        // Add timestamp and unique ID
        enrollmentData.id = Date.now();
        enrollmentData.enrollmentDate = new Date().toISOString();
        
        const enrollment = new Enrollment(enrollmentData);
        await enrollment.save();
        
        res.json({ 
            success: true, 
            message: 'Enrollment saved successfully',
            enrollmentId: enrollmentData.id
        });
    } catch (error) {
        console.error('Error processing enrollment:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Error processing enrollment: ' + error.message 
        });
    }
});

// Get all enrollments
app.get('/api/enrollments', async (req, res) => {
    try {
        const enrollments = await Enrollment.find({});
        res.json(enrollments);
    } catch (error) {
        console.error('Error fetching enrollments:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Error fetching enrollments' 
        });
    }
});

// Get enrollment by ID
app.get('/api/enrollments/:id', async (req, res) => {
    try {
        const enrollment = await Enrollment.findOne({ id: parseInt(req.params.id) });
        
        if (enrollment) {
            res.json(enrollment);
        } else {
            res.status(404).json({ 
                success: false, 
                message: 'Enrollment not found' 
            });
        }
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: 'Error fetching enrollment' 
        });
    }
});

// Delete enrollment
app.delete('/api/enrollments/:id', async (req, res) => {
    try {
        const result = await Enrollment.deleteOne({ id: parseInt(req.params.id) });
        
        if (result.deletedCount > 0) {
            res.json({ 
                success: true, 
                message: 'Enrollment deleted successfully' 
            });
        } else {
            res.status(404).json({ 
                success: false, 
                message: 'Enrollment not found' 
            });
        }
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: 'Error deleting enrollment' 
        });
    }
});

// Get analytics data
app.get('/api/analytics', async (req, res) => {
    try {
        const enrollments = await Enrollment.find({});

        const analytics = {
            totalEnrollments: enrollments.length,
            byStrand: {
                stem: enrollments.filter(e => e.studentInfo?.strand === 'stem').length,
                humss: enrollments.filter(e => e.studentInfo?.strand === 'humss').length,
                abm: enrollments.filter(e => e.studentInfo?.strand === 'abm').length,
                tvl: enrollments.filter(e => e.studentInfo?.strand === 'tvl').length
            },
            byGender: {
                male: enrollments.filter(e => e.studentInfo?.sex === 'male').length,
                female: enrollments.filter(e => e.studentInfo?.sex === 'female').length
            },
            byGradeLevel: {
                '11': enrollments.filter(e => e.studentInfo?.gradeLevel === '11').length,
                '12': enrollments.filter(e => e.studentInfo?.gradeLevel === '12').length
            },
            averageGWA: (enrollments.reduce((sum, e) => sum + parseFloat(e.studentInfo?.gwa || 0), 0) / (enrollments.length || 1)).toFixed(2),
            todayEnrollments: enrollments.filter(e => {
                const enrollDate = new Date(e.enrollmentDate).toDateString();
                const today = new Date().toDateString();
                return enrollDate === today;
            }).length
        };

        res.json(analytics);
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: 'Error fetching analytics' 
        });
    }
});

// Get statistics by strand
app.get('/api/analytics/strand/:strand', async (req, res) => {
    try {
        const strand = req.params.strand;
        const strandEnrollments = await Enrollment.find({ 'studentInfo.strand': strand });

        res.json({
            strand: strand,
            count: strandEnrollments.length,
            byGrade: {
                '11': strandEnrollments.filter(e => e.studentInfo?.gradeLevel === '11').length,
                '12': strandEnrollments.filter(e => e.studentInfo?.gradeLevel === '12').length
            },
            byGender: {
                male: strandEnrollments.filter(e => e.studentInfo?.sex === 'male').length,
                female: strandEnrollments.filter(e => e.studentInfo?.sex === 'female').length
            },
            averageGWA: (strandEnrollments.reduce((sum, e) => sum + parseFloat(e.studentInfo?.gwa || 0), 0) / (strandEnrollments.length || 1)).toFixed(2)
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: 'Error fetching strand analytics' 
        });
    }
});

// Path to admin database file
const adminDbPath = path.join(__dirname, 'admin-accounts.json');

// Initialize admin database if it doesn't exist
if (!fs.existsSync(adminDbPath)) {
    const defaultAdmin = {
        accounts: [
            { id: 1, username: 'admin', password: 'admin123', email: 'admin@shacses.edu' }
        ]
    };
    fs.writeFileSync(adminDbPath, JSON.stringify(defaultAdmin, null, 2));
}

// Helper function to read admin data
function readAdminAccounts() {
    try {
        const data = fs.readFileSync(adminDbPath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading admin accounts:', error);
        return { accounts: [] };
    }
}

// Helper function to write admin data
function writeAdminAccounts(data) {
    try {
        fs.writeFileSync(adminDbPath, JSON.stringify(data, null, 2));
        return true;
    } catch (error) {
        console.error('Error writing admin accounts:', error);
        return false;
    }
}

// Create admin account endpoint
app.post('/api/admin/create', (req, res) => {
    try {
        const { username, password, email } = req.body;
        
        // Validate input
        if (!username || !password || !email) {
            return res.status(400).json({ 
                success: false, 
                message: 'Username, password, and email are required' 
            });
        }
        
        const db = readAdminAccounts();
        
        // Check if username already exists
        if (db.accounts.some(acc => acc.username === username)) {
            return res.status(400).json({ 
                success: false, 
                message: 'Username already exists' 
            });
        }
        
        // Create new account
        const newAccount = {
            id: Date.now(),
            username: username,
            password: password,
            email: email
        };
        
        db.accounts.push(newAccount);
        const success = writeAdminAccounts(db);
        
        if (success) {
            res.json({ 
                success: true, 
                message: 'Admin account created successfully' 
            });
        } else {
            res.status(500).json({ 
                success: false, 
                message: 'Failed to create account' 
            });
        }
    } catch (error) {
        console.error('Error creating admin account:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Error creating account: ' + error.message 
        });
    }
});

// Login endpoint
app.post('/api/admin/login', (req, res) => {
    try {
        const { username, password } = req.body;
        
        if (!username || !password) {
            return res.status(400).json({ 
                success: false, 
                message: 'Username and password are required' 
            });
        }
        
        const db = readAdminAccounts();
        const account = db.accounts.find(acc => acc.username === username && acc.password === password);
        
        if (account) {
            res.json({ 
                success: true, 
                message: 'Login successful',
                admin: { id: account.id, username: account.username, email: account.email }
            });
        } else {
            res.status(401).json({ 
                success: false, 
                message: 'Invalid username or password' 
            });
        }
    } catch (error) {
        console.error('Error during login:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Error during login: ' + error.message 
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`\n✓ Enrollment database server running on port ${PORT}`);
    console.log(`✓ URL: http://localhost:${PORT}`);
    console.log(`✓ Database: ${MONGODB_URI.includes('mongodb+srv') ? 'MongoDB Atlas (Online)' : 'Local MongoDB'}`);
    console.log(`✓ API ready for enrollment submissions\n`);
});
