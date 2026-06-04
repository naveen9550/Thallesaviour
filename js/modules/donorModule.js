/**
 * Donor Module
 * Handles donor registration form and data management
 */

const DONOR_MODULE = {
    currentDonorId: null,
    isEditMode: false,

    /**
     * Initialize donor form
     */
    init() {
        const user = Storage.getCurrentUser();
        if (!user || user.role !== 'donor') return;

        const existingDonor = Storage.getDonorByUserId(user.id);
        const container = document.getElementById('dashboardContent');

        if (existingDonor) {
            this.currentDonorId = existingDonor.id;
            container.innerHTML = this.renderDonorForm(existingDonor, true);
        } else {
            container.innerHTML = this.renderDonorForm(null, false);
        }

        this.attachEventListeners();
    },

    /**
     * Render donor form
     */
    renderDonorForm(donor = null, hasData = false) {
        const data = donor || {};
        
        let html = `
            <div class="form-container">
                <h1 class="form-title">Donor Registration Form</h1>
        `;

        if (hasData && !this.isEditMode) {
            html += `
                <div class="data-display">
                    <div class="data-display-title">Your Registration Details</div>
                    <div class="data-items">
                        <div class="data-item">
                            <div class="data-item-label">Full Name</div>
                            <div class="data-item-value">${data.fullName || 'N/A'}</div>
                        </div>
                        <div class="data-item">
                            <div class="data-item-label">Date of Birth</div>
                            <div class="data-item-value">${data.dateOfBirth || 'N/A'}</div>
                        </div>
                        <div class="data-item">
                            <div class="data-item-label">Gender</div>
                            <div class="data-item-value">${data.gender || 'N/A'}</div>
                        </div>
                        <div class="data-item">
                            <div class="data-item-label">Blood Type</div>
                            <div class="data-item-value">${data.bloodType || 'N/A'}</div>
                        </div>
                        <div class="data-item">
                            <div class="data-item-label">Mobile Number</div>
                            <div class="data-item-value">${data.mobileNumber || 'N/A'}</div>
                        </div>
                        <div class="data-item">
                            <div class="data-item-label">Last Donation Date</div>
                            <div class="data-item-value">${data.lastDonationDate || 'First time'}</div>
                        </div>
                        <div class="data-item">
                            <div class="data-item-label">Hemoglobin Level</div>
                            <div class="data-item-value">${data.hemoglobinLevel || 'N/A'}</div>
                        </div>
                        <div class="data-item">
                            <div class="data-item-label">Blood Group</div>
                            <div class="data-item-value">${data.thalassemiaPhenotype || 'N/A'}</div>
                        </div>
                        <div class="data-item">
                            <div class="data-item-label">Location / Zip Code</div>
                            <div class="data-item-value">${data.locationZipCode || 'N/A'}</div>
                        </div>
                        <div class="data-item">
                            <div class="data-item-label">Emergency Mobilization</div>
                            <div class="data-item-value">${data.emergencyMobilization ? 'Yes' : 'No'}</div>
                        </div>
                        <div class="data-item">
                            <div class="data-item-label">Preferred Language</div>
                            <div class="data-item-value">${data.preferredLanguage || 'N/A'}</div>
                        </div>
                    </div>
                </div>
                <div class="form-actions">
                    <button class="btn btn-secondary" onclick="DONOR_MODULE.toggleEditMode()">Edit Profile</button>
                </div>
            </div>
            `;
            return html;
        }

        html += `
            <form id="donorForm">
                <!-- PERSONAL IDENTITY -->
                <div class="form-section">
                    <div class="form-section-title">PERSONAL IDENTITY</div>
                    
                    <div class="form-group">
                        <label for="fullName">Full Name <span class="required">*</span></label>
                        <input type="text" id="fullName" name="fullName" required value="${data.fullName || ''}">
                        <div class="error-text"></div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="dateOfBirth">Date of Birth <span class="required">*</span></label>
                            <input type="date" id="dateOfBirth" name="dateOfBirth" required value="${data.dateOfBirth || ''}">
                            <div class="error-text"></div>
                        </div>

                        <div class="form-group">
                            <label for="gender">Gender <span class="required">*</span></label>
                            <select id="gender" name="gender" required>
                                <option value="">Select Gender</option>
                                <option value="male" ${data.gender === 'male' ? 'selected' : ''}>Male</option>
                                <option value="female" ${data.gender === 'female' ? 'selected' : ''}>Female</option>
                                <option value="other" ${data.gender === 'other' ? 'selected' : ''}>Other</option>
                            </select>
                            <div class="error-text"></div>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="mobileNumber">Mobile Number <span class="required">*</span></label>
                            <input type="tel" id="mobileNumber" name="mobileNumber" placeholder="+91 9876543210" required value="${data.mobileNumber || ''}">
                            <p class="helper-text-form">Used for 2FA and urgent matching.</p>
                            <div class="error-text"></div>
                        </div>

                        <div class="form-group">
                            <label for="governmentId">Government ID Verification <span class="required">*</span></label>
                            <div class="file-upload-area" id="fileUploadArea">
                                <div class="file-upload-icon">📄</div>
                                <div class="file-upload-text">Drag & Drop File or Click to Upload</div>
                                <input type="file" id="governmentId" name="governmentId" accept=".pdf,.jpg,.png,.jpeg">
                            </div>
                            <div id="fileName" class="helper-text-form">${data.governmentId ? '✓ ' + data.governmentId : ''}</div>
                        </div>
                    </div>
                </div>

                <!-- MEDICAL PROFILE -->
                <div class="form-section">
                    <div class="form-section-title">MEDICAL PROFILE</div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="bloodType">Blood Group <span class="required">*</span></label>
                            <select id="bloodType" name="bloodType" required>
                                <option value="">Select Blood Type</option>
                                <option value="O+" ${data.bloodType === 'O+' ? 'selected' : ''}>O+</option>
                                <option value="O-" ${data.bloodType === 'O-' ? 'selected' : ''}>O-</option>
                                <option value="A+" ${data.bloodType === 'A+' ? 'selected' : ''}>A+</option>
                                <option value="A-" ${data.bloodType === 'A-' ? 'selected' : ''}>A-</option>
                                <option value="B+" ${data.bloodType === 'B+' ? 'selected' : ''}>B+</option>
                                <option value="B-" ${data.bloodType === 'B-' ? 'selected' : ''}>B-</option>
                                <option value="AB+" ${data.bloodType === 'AB+' ? 'selected' : ''}>AB+</option>
                                <option value="AB-" ${data.bloodType === 'AB-' ? 'selected' : ''}>AB-</option>
                            </select>
                            <div class="error-text"></div>
                        </div>

                        <div class="form-group">
                            <label for="lastDonationDate">Last Donation Date</label>
                            <input type="date" id="lastDonationDate" name="lastDonationDate" value="${data.lastDonationDate || ''}">
                            <p class="helper-text-form">System will prevent donation if less than 56 days ago.</p>
                            <div class="error-text"></div>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="hemoglobinLevel">Hemoglobin Level (g/dL)</label>
                            <input type="number" id="hemoglobinLevel" name="hemoglobinLevel" step="0.1" placeholder="e.g., 12.5" value="${data.hemoglobinLevel || ''}">
                            <p class="helper-text-form">Minimum required: 12.5 g/dL</p>
                            <div class="error-text"></div>
                        </div>

                        <div class="form-group">
                            <label for="thalassemiaPhenotype">Thalassemia Phenotype (Optional)</label>
                            <input type="text" id="thalassemiaPhenotype" name="thalassemiaPhenotype" placeholder="e.g., Beta+" value="${data.thalassemiaPhenotype || ''}">
                            <p class="helper-text-form">Leave blank if unknown.</p>
                        </div>
                    </div>

                    <div class="form-group">
                        <label>Recent Illness? <span class="required">*</span></label>
                        <div class="checkbox-group">
                            <div class="checkbox-item">
                                <input type="radio" id="recentIllnessNo" name="recentIllness" value="no" ${!data.recentIllness ? 'checked' : ''} required>
                                <label for="recentIllnessNo">No</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="radio" id="recentIllnessYes" name="recentIllness" value="yes" ${data.recentIllness === 'yes' ? 'checked' : ''}>
                                <label for="recentIllnessYes">Yes (Please specify)</label>
                            </div>
                        </div>
                    </div>

                    <div id="recentIllnessDetails" class="conditional-field ${data.recentIllness === 'yes' ? '' : 'hidden'}">
                        <div class="form-group">
                            <label for="illnessDetails">Illness Details</label>
                            <textarea id="illnessDetails" name="illnessDetails" placeholder="Describe the recent illness...">${data.illnessDetails || ''}</textarea>
                        </div>

                        <div class="form-group">
                            <label for="illnessDate">Date of Illness</label>
                            <input type="date" id="illnessDate" name="illnessDate" value="${data.illnessDate || ''}">
                        </div>
                    </div>
                </div>

                <!-- HEALTH SCREENING -->
                <div class="form-section">
                    <div class="form-section-title">HEALTH SCREENING</div>

                    <div class="form-group">
                        <label>Medication Allergies?</label>
                        <textarea id="medicationAllergies" name="medicationAllergies" placeholder="List any medication allergies...">${data.medicationAllergies || ''}</textarea>
                    </div>

                    <div class="form-group">
                        <label>Infectious Disease History? <span class="required">*</span></label>
                        <div class="checkbox-group">
                            <div class="checkbox-item">
                                <input type="radio" id="infectiousDiseaseNo" name="infectiousDisease" value="no" ${!data.infectiousDisease ? 'checked' : ''} required>
                                <label for="infectiousDiseaseNo">No</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="radio" id="infectiousDiseaseYes" name="infectiousDisease" value="yes" ${data.infectiousDisease === 'yes' ? 'checked' : ''}>
                                <label for="infectiousDiseaseYes">Yes (Please specify)</label>
                            </div>
                        </div>
                    </div>

                    <div id="infectiousDiseaseDetails" class="conditional-field ${data.infectiousDisease === 'yes' ? '' : 'hidden'}">
                        <div class="form-group">
                            <label for="diseaseType">Disease Type</label>
                            <input type="text" id="diseaseType" name="diseaseType" placeholder="e.g., HIV, Hepatitis B, etc." value="${data.diseaseType || ''}">
                        </div>
                    </div>

                    <div class="form-group">
                        <label>Recent Tattoo/Piercing?</label>
                        <div class="checkbox-group">
                            <div class="checkbox-item">
                                <input type="radio" id="tattooNo" name="tattoo" value="no" ${!data.tattoo ? 'checked' : ''}>
                                <label for="tattooNo">No</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="radio" id="tattooYes" name="tattoo" value="yes" ${data.tattoo === 'yes' ? 'checked' : ''}>
                                <label for="tattooYes">Yes</label>
                            </div>
                        </div>
                        <p class="helper-text-form">Requires ≥12 month clearance if yes.</p>
                    </div>
                </div>

                <!-- ECOSYSTEM PREFERENCES -->
                <div class="form-section">
                    <div class="form-section-title">ECOSYSTEM PREFERENCES</div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="locationZipCode">Location / Zip Code <span class="required">*</span></label>
                            <input type="text" id="locationZipCode" name="locationZipCode" placeholder="e.g., 500081" required value="${data.locationZipCode || ''}">
                            <div class="error-text"></div>
                        </div>

                        <div class="form-group">
                            <label for="preferredLanguage">Preferred Language</label>
                            <select id="preferredLanguage" name="preferredLanguage">
                                <option value="">Select Language</option>
                                <option value="english" ${data.preferredLanguage === 'english' ? 'selected' : ''}>English</option>
                                <option value="hindi" ${data.preferredLanguage === 'hindi' ? 'selected' : ''}>Hindi</option>
                                <option value="telugu" ${data.preferredLanguage === 'telugu' ? 'selected' : ''}>Telugu</option>
                                <option value="tamil" ${data.preferredLanguage === 'tamil' ? 'selected' : ''}>Tamil</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-group">
                        <label class="toggle-switch">
                            Emergency Mobilization
                            <input type="checkbox" id="emergencyMobilization" name="emergencyMobilization" ${data.emergencyMobilization ? 'checked' : ''}>
                        </label>
                        <p class="helper-text-form">I agree to be contacted by the AI Persuader Agent for critical local shortages.</p>
                    </div>
                </div>

                <!-- CONSENT & LEGAL -->
                <div class="form-section">
                    <div class="form-section-title">CONSENT & LEGAL</div>

                    <div class="form-group">
                        <div class="checkbox-item">
                            <input type="checkbox" id="healthCertification" name="healthCertification" required ${data.healthCertification ? 'checked' : ''}>
                            <label for="healthCertification">I certify that the health screening answers are accurate <span class="required">*</span></label>
                        </div>
                    </div>

                    <div class="form-group">
                        <div class="checkbox-item">
                            <input type="checkbox" id="riskUnderstanding" name="riskUnderstanding" required ${data.riskUnderstanding ? 'checked' : ''}>
                            <label for="riskUnderstanding">I understand donation risks and side effects <span class="required">*</span></label>
                        </div>
                    </div>

                    <div class="form-group">
                        <div class="checkbox-item">
                            <input type="checkbox" id="dataConsent" name="dataConsent" required ${data.dataConsent ? 'checked' : ''}>
                            <label for="dataConsent">I consent to data processing and sharing for blood matching <span class="required">*</span></label>
                        </div>
                    </div>
                </div>

                <!-- FORM ACTIONS -->
                <div class="form-actions">
                    <button type="button" class="btn btn-secondary" onclick="app.showRoleSelection()">Back</button>
                    <button type="submit" class="btn btn-primary">Submit & Save Profile</button>
                </div>
            </form>
        `;

        return html;
    },

    /**
     * Attach event listeners
     */
    attachEventListeners() {
        const form = document.getElementById('donorForm');
        if (form) {
            form.addEventListener('submit', (e) => this.handleSubmit(e));

            // Conditional field logic for recent illness
            const recentIllnessRadios = document.querySelectorAll('input[name="recentIllness"]');
            recentIllnessRadios.forEach(radio => {
                radio.addEventListener('change', (e) => {
                    const detailsDiv = document.getElementById('recentIllnessDetails');
                    if (e.target.value === 'yes') {
                        detailsDiv.classList.remove('hidden');
                    } else {
                        detailsDiv.classList.add('hidden');
                    }
                });
            });

            // Conditional field logic for infectious disease
            const infectiousDiseaseRadios = document.querySelectorAll('input[name="infectiousDisease"]');
            infectiousDiseaseRadios.forEach(radio => {
                radio.addEventListener('change', (e) => {
                    const detailsDiv = document.getElementById('infectiousDiseaseDetails');
                    if (e.target.value === 'yes') {
                        detailsDiv.classList.remove('hidden');
                    } else {
                        detailsDiv.classList.add('hidden');
                    }
                });
            });

            // File upload
            const fileUploadArea = document.getElementById('fileUploadArea');
            const fileInput = document.getElementById('governmentId');
            if (fileUploadArea && fileInput) {
                fileUploadArea.addEventListener('click', () => fileInput.click());
                fileUploadArea.addEventListener('dragover', (e) => {
                    e.preventDefault();
                    fileUploadArea.classList.add('drag-over');
                });
                fileUploadArea.addEventListener('dragleave', () => {
                    fileUploadArea.classList.remove('drag-over');
                });
                fileUploadArea.addEventListener('drop', (e) => {
                    e.preventDefault();
                    fileUploadArea.classList.remove('drag-over');
                    if (e.dataTransfer.files.length) {
                        fileInput.files = e.dataTransfer.files;
                        document.getElementById('fileName').textContent = '✓ ' + e.dataTransfer.files[0].name;
                    }
                });
                fileInput.addEventListener('change', (e) => {
                    if (e.target.files.length) {
                        document.getElementById('fileName').textContent = '✓ ' + e.target.files[0].name;
                    }
                });
            }
        }
    },

    /**
     * Handle form submission
     */
    handleSubmit(e) {
        e.preventDefault();

        const formData = {
            userId: Storage.getCurrentUser().id,
            fullName: document.getElementById('fullName').value,
            dateOfBirth: document.getElementById('dateOfBirth').value,
            gender: document.getElementById('gender').value,
            mobileNumber: document.getElementById('mobileNumber').value,
            governmentId: document.getElementById('governmentId').files[0]?.name || '',
            bloodType: document.getElementById('bloodType').value,
            lastDonationDate: document.getElementById('lastDonationDate').value,
            hemoglobinLevel: document.getElementById('hemoglobinLevel').value,
            thalassemiaPhenotype: document.getElementById('thalassemiaPhenotype').value,
            recentIllness: document.querySelector('input[name="recentIllness"]:checked').value,
            illnessDetails: document.getElementById('illnessDetails').value,
            illnessDate: document.getElementById('illnessDate').value,
            medicationAllergies: document.getElementById('medicationAllergies').value,
            infectiousDisease: document.querySelector('input[name="infectiousDisease"]:checked').value,
            diseaseType: document.getElementById('diseaseType').value,
            tattoo: document.querySelector('input[name="tattoo"]:checked').value,
            locationZipCode: document.getElementById('locationZipCode').value,
            preferredLanguage: document.getElementById('preferredLanguage').value,
            emergencyMobilization: document.getElementById('emergencyMobilization').checked,
            healthCertification: document.getElementById('healthCertification').checked,
            riskUnderstanding: document.getElementById('riskUnderstanding').checked,
            dataConsent: document.getElementById('dataConsent').checked
        };

        // Validate required fields
        if (!this.validateForm(formData)) {
            return;
        }

        // Save donor data
        if (this.currentDonorId && this.isEditMode) {
            Storage.updateDonor(this.currentDonorId, formData);
        } else {
            const donor = Storage.addDonor(formData);
            this.currentDonorId = donor.id;
        }

        this.isEditMode = false;
        this.init();
        this.showSuccessMessage('Profile saved successfully!');
    },

    /**
     * Validate form
     */
    validateForm(data) {
        let isValid = true;

        if (!data.fullName.trim()) {
            this.showFieldError('fullName', 'Full name is required');
            isValid = false;
        }

        if (!data.dateOfBirth) {
            this.showFieldError('dateOfBirth', 'Date of birth is required');
            isValid = false;
        }

        if (!data.gender) {
            this.showFieldError('gender', 'Gender is required');
            isValid = false;
        }

        if (!data.mobileNumber.trim() || data.mobileNumber.length < 10) {
            this.showFieldError('mobileNumber', 'Valid mobile number is required');
            isValid = false;
        }

        if (!data.bloodType) {
            this.showFieldError('bloodType', 'Blood type is required');
            isValid = false;
        }

        if (!data.locationZipCode.trim()) {
            this.showFieldError('locationZipCode', 'Location/Zip code is required');
            isValid = false;
        }

        if (!data.healthCertification || !data.riskUnderstanding || !data.dataConsent) {
            alert('Please accept all consent agreements');
            isValid = false;
        }

        return isValid;
    },

    /**
     * Show field error
     */
    showFieldError(fieldId, message) {
        const field = document.getElementById(fieldId);
        if (field) {
            field.classList.add('error-field');
            const errorText = field.parentElement.querySelector('.error-text');
            if (errorText) {
                errorText.textContent = message;
                errorText.style.display = 'block';
            }
        }
    },

    /**
     * Show success message
     */
    showSuccessMessage(message) {
        const container = document.querySelector('.form-container');
        if (container) {
            const msg = document.createElement('div');
            msg.className = 'success-message';
            msg.textContent = message;
            container.insertBefore(msg, container.firstChild);
            setTimeout(() => msg.remove(), 3000);
        }
    },

    /**
     * Toggle edit mode
     */
    toggleEditMode() {
        this.isEditMode = !this.isEditMode;
        this.init();
    }
};
