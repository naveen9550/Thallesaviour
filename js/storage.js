/**
 * LocalStorage Management
 * Handles all data persistence for the application
 */

const Storage = {
    // Keys
    KEYS: {
        USERS: 'thallesaviour_users',
        CURRENT_USER: 'thallesaviour_current_user',
        DONORS: 'thallesaviour_donors',
        PATIENTS: 'thallesaviour_patients',
        VOLUNTEERS: 'thallesaviour_volunteers',
        NGOS: 'thallesaviour_ngos'
    },

    /**
     * Initialize storage with default data
     */
    init() {
        if (!this.getUsers()) {
            this.setUsers([]);
        }
        if (!this.getDonors()) {
            this.setDonors([]);
        }
        if (!this.getPatients()) {
            this.setPatients([]);
        }
        if (!this.getVolunteers()) {
            this.setVolunteers([]);
        }
        if (!this.getNGOs()) {
            this.setNGOs([]);
        }
    },

    // User Management
    getUsers() {
        const data = localStorage.getItem(this.KEYS.USERS);
        return data ? JSON.parse(data) : null;
    },

    setUsers(users) {
        localStorage.setItem(this.KEYS.USERS, JSON.stringify(users));
    },

    addUser(phone, role) {
        const users = this.getUsers() || [];
        const existingUser = users.find(u => u.phone === phone);
        
        if (existingUser) {
            return existingUser;
        }

        const user = {
            id: this.generateId(),
            phone: phone,
            role: role,
            createdAt: new Date().toISOString(),
            lastLogin: new Date().toISOString()
        };

        users.push(user);
        this.setUsers(users);
        return user;
    },

    getUserByPhone(phone) {
        const users = this.getUsers() || [];
        return users.find(u => u.phone === phone);
    },

    getCurrentUser() {
        const data = localStorage.getItem(this.KEYS.CURRENT_USER);
        return data ? JSON.parse(data) : null;
    },

    setCurrentUser(user) {
        localStorage.setItem(this.KEYS.CURRENT_USER, JSON.stringify(user));
    },

    clearCurrentUser() {
        localStorage.removeItem(this.KEYS.CURRENT_USER);
    },

    // Donor Management
    getDonors() {
        const data = localStorage.getItem(this.KEYS.DONORS);
        return data ? JSON.parse(data) : null;
    },

    setDonors(donors) {
        localStorage.setItem(this.KEYS.DONORS, JSON.stringify(donors));
    },

    addDonor(donorData) {
        const donors = this.getDonors() || [];
        const donor = {
            id: this.generateId(),
            ...donorData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        donors.push(donor);
        this.setDonors(donors);
        return donor;
    },

    getDonorByUserId(userId) {
        const donors = this.getDonors() || [];
        return donors.find(d => d.userId === userId);
    },

    updateDonor(donorId, donorData) {
        const donors = this.getDonors() || [];
        const index = donors.findIndex(d => d.id === donorId);
        
        if (index !== -1) {
            donors[index] = {
                ...donors[index],
                ...donorData,
                updatedAt: new Date().toISOString()
            };
            this.setDonors(donors);
            return donors[index];
        }
        return null;
    },

    // Patient Management
    getPatients() {
        const data = localStorage.getItem(this.KEYS.PATIENTS);
        return data ? JSON.parse(data) : null;
    },

    setPatients(patients) {
        localStorage.setItem(this.KEYS.PATIENTS, JSON.stringify(patients));
    },

    addPatient(patientData) {
        const patients = this.getPatients() || [];
        const patient = {
            id: this.generateId(),
            ...patientData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        patients.push(patient);
        this.setPatients(patients);
        return patient;
    },

    getPatientByUserId(userId) {
        const patients = this.getPatients() || [];
        return patients.find(p => p.userId === userId);
    },

    updatePatient(patientId, patientData) {
        const patients = this.getPatients() || [];
        const index = patients.findIndex(p => p.id === patientId);
        
        if (index !== -1) {
            patients[index] = {
                ...patients[index],
                ...patientData,
                updatedAt: new Date().toISOString()
            };
            this.setPatients(patients);
            return patients[index];
        }
        return null;
    },

    // Volunteer Management
    getVolunteers() {
        const data = localStorage.getItem(this.KEYS.VOLUNTEERS);
        return data ? JSON.parse(data) : null;
    },

    setVolunteers(volunteers) {
        localStorage.setItem(this.KEYS.VOLUNTEERS, JSON.stringify(volunteers));
    },

    addVolunteer(volunteerData) {
        const volunteers = this.getVolunteers() || [];
        const volunteer = {
            id: this.generateId(),
            ...volunteerData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        volunteers.push(volunteer);
        this.setVolunteers(volunteers);
        return volunteer;
    },

    getVolunteerByUserId(userId) {
        const volunteers = this.getVolunteers() || [];
        return volunteers.find(v => v.userId === userId);
    },

    updateVolunteer(volunteerId, volunteerData) {
        const volunteers = this.getVolunteers() || [];
        const index = volunteers.findIndex(v => v.id === volunteerId);
        
        if (index !== -1) {
            volunteers[index] = {
                ...volunteers[index],
                ...volunteerData,
                updatedAt: new Date().toISOString()
            };
            this.setVolunteers(volunteers);
            return volunteers[index];
        }
        return null;
    },

    // NGO Management
    getNGOs() {
        const data = localStorage.getItem(this.KEYS.NGOS);
        return data ? JSON.parse(data) : null;
    },

    setNGOs(ngos) {
        localStorage.setItem(this.KEYS.NGOS, JSON.stringify(ngos));
    },

    addNGO(ngoData) {
        const ngos = this.getNGOs() || [];
        const ngo = {
            id: this.generateId(),
            ...ngoData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        ngos.push(ngo);
        this.setNGOs(ngos);
        return ngo;
    },

    getNGOByUserId(userId) {
        const ngos = this.getNGOs() || [];
        return ngos.find(n => n.userId === userId);
    },

    updateNGO(ngoId, ngoData) {
        const ngos = this.getNGOs() || [];
        const index = ngos.findIndex(n => n.id === ngoId);
        
        if (index !== -1) {
            ngos[index] = {
                ...ngos[index],
                ...ngoData,
                updatedAt: new Date().toISOString()
            };
            this.setNGOs(ngos);
            return ngos[index];
        }
        return null;
    },

    // API-backed User (OTP)
    async addOrGetUserFromOtp({ phone, role }) {
        const res = await fetch('http://localhost:3000/api/users/from-otp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ phone, role })
        });

        if (!res.ok) {
            const text = await res.text().catch(() => '');
            throw new Error(`API error ${res.status}: ${text}`);
        }

        // backend returns {id, phone, role, createdAt, lastLogin}
        return await res.json();
    },

    // Utility Functions
    generateId() {
        return 'id_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    },

    clear() {
        localStorage.clear();
    }
};

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    Storage.init();
});
