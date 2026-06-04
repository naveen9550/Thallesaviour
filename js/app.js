/**
 * Main Application Controller
 * Orchestrates the entire flow: role selection → login → dashboard
 */

const app = {
    currentRole: null,

    /**
     * Initialize the application
     */
    init() {
        this.attachEventListeners();
        this.showRoleSelection();
    },

    /**
     * Attach global event listeners
     */
    attachEventListeners() {
        // Role Selection
        document.querySelectorAll('.role-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const role = card.dataset.role;
                this.selectRole(role);
            });
        });

        // Phone Input (Send OTP)
        document.getElementById('sendOtpBtn').addEventListener('click', () => {
            const phone = document.getElementById('phoneInput').value;
            if (AUTH_MODULE.sendOtp(phone)) {
                AUTH_MODULE.currentRole = this.currentRole;
            }
        });

        // OTP Input (Verify OTP)
        document.getElementById('verifyOtpBtn').addEventListener('click', () => {
            const otp = document.getElementById('otpInput').value;
            if (AUTH_MODULE.verifyOtp(otp)) {
                this.showDashboard();
            }
        });

        // Logout Button
        document.getElementById('logoutBtn').addEventListener('click', () => {
            this.logout();
        });

        // Enter key support
        document.getElementById('phoneInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                document.getElementById('sendOtpBtn').click();
            }
        });

        document.getElementById('otpInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                document.getElementById('verifyOtpBtn').click();
            }
        });
    },

    /**
     * Show role selection screen
     */
    showRoleSelection() {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById('roleSelectionScreen').classList.add('active');
        this.currentRole = null;
    },

    /**
     * Select a role and show login
     */
    selectRole(role) {
        this.currentRole = role;
        this.showLoginScreen();
    },

    /**
     * Show login screen
     */
    showLoginScreen() {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById('loginScreen').classList.add('active');
        AUTH_MODULE.showPhoneInput();
        AUTH_MODULE.currentRole = this.currentRole;
        document.getElementById('phoneInput').focus();
    },

    /**
     * Show dashboard
     */
    showDashboard() {
        const user = Storage.getCurrentUser();
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById('dashboardScreen').classList.add('active');
        document.getElementById('userPhone').textContent = user.phone;

        // Load appropriate form based on role
        switch (user.role) {
            case 'donor':
                DONOR_MODULE.init();
                break;
            case 'patient':
                PATIENT_MODULE.init();
                break;
            case 'volunteer':
                VOLUNTEER_MODULE.init();
                break;
            case 'ngo':
                NGO_MODULE.init();
                break;
        }
    },

    /**
     * Logout
     */
    logout() {
        Storage.clearCurrentUser();
        this.showRoleSelection();
    },

    /**
     * Reset OTP (used to go back to phone input)
     */
    resetOtp() {
        AUTH_MODULE.showPhoneInput();
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
