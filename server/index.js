const express = require('express');
const cors = require('cors');
const {
  initDb,
  upsertUserFromOtp,
  getUserByPhone,
  getDonorByUserId,
  upsertDonor,
  getPatientByUserId,
  upsertPatient,
  getVolunteerByUserId,
  upsertVolunteer,
  getNgoByUserId,
  upsertNgo
} = require('./db');


const app = express();

app.use(cors());
app.use(express.json({ limit: '2mb' }));

app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

// OTP demo: create/get user by phone+role
// body: { phone: string, role: string }
app.post('/api/users/from-otp', async (req, res) => {
  try {
    const { phone, role } = req.body || {};
    if (!phone || !role) {
      return res.status(400).json({ error: 'phone and role are required' });
    }

    const user = await upsertUserFromOtp(phone, role);
    res.json(user);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to create/get user' });
  }
});

app.get('/api/users/by-phone/:phone', async (req, res) => {
  try {
    const user = await getUserByPhone(req.params.phone);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// Donor
app.get('/api/donors/by-user/:userId', async (req, res) => {
  try {
    const donor = await getDonorByUserId(req.params.userId);
    res.json(donor);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to fetch donor' });
  }
});

app.post('/api/donors', async (req, res) => {
  try {
    const donor = await upsertDonor(req.body);
    res.json(donor);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to save donor' });
  }
});

app.put('/api/donors/:donorId', async (req, res) => {
  try {
    const donor = await upsertDonor({ ...req.body, donorId: req.params.donorId });
    res.json(donor);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to update donor' });
  }
});

// Patient
app.get('/api/patients/by-user/:userId', async (req, res) => {
  try {
    const patient = await getPatientByUserId(req.params.userId);
    res.json(patient);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to fetch patient request' });
  }
});

app.post('/api/patients', async (req, res) => {
  try {
    const patient = await upsertPatient(req.body);
    res.json(patient);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to save patient request' });
  }
});

app.put('/api/patients/:patientId', async (req, res) => {
  try {
    const patient = await upsertPatient({ ...req.body, patientId: req.params.patientId });
    res.json(patient);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to update patient request' });
  }
});

// Volunteer
app.get('/api/volunteers/by-user/:userId', async (req, res) => {
  try {
    const volunteer = await getVolunteerByUserId(req.params.userId);
    res.json(volunteer);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to fetch volunteer application' });
  }
});

app.post('/api/volunteers', async (req, res) => {
  try {
    const volunteer = await upsertVolunteer(req.body);
    res.json(volunteer);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to save volunteer application' });
  }
});

app.put('/api/volunteers/:volunteerId', async (req, res) => {
  try {
    const volunteer = await upsertVolunteer({ ...req.body, volunteerId: req.params.volunteerId });
    res.json(volunteer);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to update volunteer application' });
  }
});

// NGO
app.get('/api/ngos/by-user/:userId', async (req, res) => {
  try {
    const ngo = await getNgoByUserId(req.params.userId);
    res.json(ngo);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to fetch NGO integration' });
  }
});

app.post('/api/ngos', async (req, res) => {
  try {
    const ngo = await upsertNgo(req.body);
    res.json(ngo);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to save NGO integration' });
  }
});

app.put('/api/ngos/:ngoId', async (req, res) => {
  try {
    const ngo = await upsertNgo({ ...req.body, ngoId: req.params.ngoId });
    res.json(ngo);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to update NGO integration' });
  }
});

const PORT = process.env.PORT || 3000;

initDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Thallesaviour API running on http://localhost:${PORT}`);
    });
  })
  .catch((e) => {
    console.error('Failed to init DB', e);
    process.exit(1);
  });

