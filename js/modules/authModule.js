/**
 * Authentication Module
 * Handles OTP-based login flow
 */

const AUTH_MODULE = {
    HARDCODED_OTP: '123456',
    currentPhoneForOtp: null,
    currentRole: null,

    /**
     * Send OTP to phone
     */
    sendOtp(phone) {
        if (!phone || phone.trim() === '') {
            this.showError('Please enter a phone number');
            return false;
        }

        if (phone.length < 10) {
            this.showError('Please enter a valid phone number');
            return false;
        }

        this.currentPhoneForOtp = phone;
        this.showOtpInput();
        this.showSuccessMessage(`OTP sent to ${phone} (Demo: 123456)`);
        return true;
    },

    /**
     * Verify OTP
     */
    async verifyOtp(otp) {
        if (!otp || otp.trim() === '') {
            this.showError('Please enter OTP');
            return false;
        }

        if (otp !== this.HARDCODED_OTP) {
            this.showError('Invalid OTP. Demo OTP: 123456');
            return false;
        }

        try {
            // Create/get user from backend
            const user = await Storage.addOrGetUserFromOtp({ phone: this.currentPhoneForOtp, role: this.currentRole });
            Storage.setCurrentUser(user);

            this.clearError();
            return true;
        } catch (e) {
            console.error(e);
            this.showError('Failed to verify OTP. Please try again.');
            return false;
        }
    },

    /**
     * Show error message
     */
    showError(message) {
        const errorEl = document.getElementById('errorMessage');
        errorEl.textContent = message;
        errorEl.classList.add('show');
    },

    /**
     * Clear error message
     */
    clearError() {
        const errorEl = document.getElementById('errorMessage');
        errorEl.textContent = '';
        errorEl.classList.remove('show');
    },

    /**
     * Show success message
     */
    showSuccessMessage(message) {
        const errorEl = document.getElementById('errorMessage');
        errorEl.textContent = message;
        errorEl.classList.add('show');
        errorEl.style.background = 'rgba(16, 185, 129, 0.1)';
        errorEl.style.borderColor = '#10b981';
        errorEl.style.color = '#10b981';
        
        setTimeout(() => {
            errorEl.style.background = 'rgba(255, 107, 107, 0.1)';
            errorEl.style.borderColor = '#ff6b6b';
            errorEl.style.color = '#ff6b6b';
        }, 2000);
    },

    /**
     * Show OTP input step
     */
    showOtpInput() {
        document.getElementById('phoneInputStep').style.display = 'none';
        document.getElementById('otpInputStep').style.display = 'block';
    },

    /**
     * Show phone input step
     */
    showPhoneInput() {
        document.getElementById('otpInputStep').style.display = 'none';
        document.getElementById('phoneInputStep').style.display = 'block';
        document.getElementById('phoneInput').value = '';
        document.getElementById('otpInput').value = '';
        this.clearError();
    }
};
