/**
 * Volunteer Module
 * Handles volunteer application form and data management
 */

const VOLUNTEER_MODULE = {
    currentVolunteerId: null,
    isEditMode: false,

    /**
     * Initialize volunteer form
     */
    init() {
        const user = Storage.getCurrentUser();
        if (!user || user.role !== 'volunteer') return;

        const existingVolunteer = Storage.getVolunteerByUserId(user.id);
        const container = document.getElementById('dashboardContent');

        if (existingVolunteer) {
            this.currentVolunteerId = existingVolunteer.id;
            container.innerHTML = this.renderVolunteerForm(existingVolunteer, true);
        } else {
            container.innerHTML = this.renderVolunteerForm(null, false);
        }

        this.attachEventListeners();
    },

    /**
     * Render volunteer form
     */
    renderVolunteerForm(volunteer = null, hasData = false) {
        const data = volunteer || {};

        let html = `
            <div class="form-container">
                <h1 class="form-title">Volunteer Application Form</h1>
        `;

        if (hasData && !this.isEditMode) {
            html += `
                <div class="data-display">
                    <div class="data-display-title">Your Application Details</div>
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
                            <div class="data-item-label">Service Areas</div>
                            <div class="data-item-value">${(data.serviceAreas || []).join(', ') || 'N/A'}</div>
                        </div>
                        <div class="data-item">
                            <div class="data-item-label">Roles</div>
                            <div class="data-item-value">${(data.roles || []).join(', ') || 'N/A'}</div>
                        </div>
                        <div class="data-item">
                            <div class="data-item-label">Hours Available</div>
                            <div class="data-item-value">${data.hoursAvailable || 'N/A'} hrs/week</div>
                        </div>
                        <div class="data-item">
                            <div class="data-item-label">Vehicle Access</div>
                            <div class="data-item-value">${data.vehicleAccess || 'N/A'}</div>
                        </div>
                    </div>
                </div>
                <div class="form-actions">
                    <button class="btn btn-secondary" onclick="VOLUNTEER_MODULE.toggleEditMode()">Edit Application</button>
                </div>
            </div>
            `;
            return html;
        }

        html += `
            <form id="volunteerForm">
                <!-- PERSONAL INFORMATION -->
                <div class="form-section">
                    <div class="form-section-title">PERSONAL INFORMATION</div>

                    <div class="form-group">
                        <label for="fullName">Full Name <span class="required">*</span></label>
                        <input type="text" id="fullName" name="fullName" required value="${data.fullName || ''}">
                        <div class="error-text"></div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="dateOfBirth">Date of Birth <span class="required">*</span></label>
                            <input type="date" id="dateOfBirth" name="dateOfBirth" required value="${data.dateOfBirth || ''}">
                            <p class="helper-text-form">Must be 18 years or older</p>
                            <div class="error-text"></div>
                        </div>

                        <div class="form-group">
                            <label for="preferredLanguage">Preferred Language</label>
                            <select id="preferredLanguage" name="preferredLanguage">
                                <option value="">Select Language</option>
                                <option value="english" ${data.preferredLanguage === 'english' ? 'selected' : ''}>English</option>
                                <option value="hindi" ${data.preferredLanguage === 'hindi' ? 'selected' : ''}>Hindi</option>
                                <option value="telugu" ${data.preferredLanguage === 'telugu' ? 'selected' : ''}>Telugu</option>
                                <option value="spanish" ${data.preferredLanguage === 'spanish' ? 'selected' : ''}>Spanish</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="email">Email <span class="required">*</span></label>
                            <input type="email" id="email" name="email" required value="${data.email || ''}">
                            <div class="error-text"></div>
                        </div>

                        <div class="form-group">
                            <label for="phone">Phone <span class="required">*</span></label>
                            <input type="tel" id="phone" name="phone" required value="${data.phone || ''}">
                            <div class="error-text"></div>
                        </div>
                    </div>
                </div>

                <!-- AVAILABILITY & TRANSPORTATION -->
                <div class="form-section">
                    <div class="form-section-title">AVAILABILITY & TRANSPORTATION</div>

                    <div class="form-group">
                        <label>Service Areas <span class="required">*</span></label>
                        <div class="checkbox-group">
                            <div class="checkbox-item">
                                <input type="checkbox" id="areaDowntown" name="serviceAreas" value="downtown" ${data.serviceAreas && data.serviceAreas.includes('downtown') ? 'checked' : ''}>
                                <label for="areaDowntown">Downtown</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="areaNorthern" name="serviceAreas" value="northern" ${data.serviceAreas && data.serviceAreas.includes('northern') ? 'checked' : ''}>
                                <label for="areaNorthern">Northern Zone</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="areaSouthern" name="serviceAreas" value="southern" ${data.serviceAreas && data.serviceAreas.includes('southern') ? 'checked' : ''}>
                                <label for="areaSouthern">Southern Zone</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="areaEastern" name="serviceAreas" value="eastern" ${data.serviceAreas && data.serviceAreas.includes('eastern') ? 'checked' : ''}>
                                <label for="areaEastern">Eastern Zone</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="areaWestern" name="serviceAreas" value="western" ${data.serviceAreas && data.serviceAreas.includes('western') ? 'checked' : ''}>
                                <label for="areaWestern">Western Zone</label>
                            </div>
                        </div>
                    </div>

                    <div class="form-group">
                        <label>Availability Type <span class="required">*</span></label>
                        <div class="checkbox-group">
                            <div class="checkbox-item">
                                <input type="checkbox" id="availWeekdays" name="availability" value="weekdays" ${data.availability && data.availability.includes('weekdays') ? 'checked' : ''}>
                                <label for="availWeekdays">Weekdays</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="availWeekends" name="availability" value="weekends" ${data.availability && data.availability.includes('weekends') ? 'checked' : ''}>
                                <label for="availWeekends">Weekends</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="availEvenings" name="availability" value="evenings" ${data.availability && data.availability.includes('evenings') ? 'checked' : ''}>
                                <label for="availEvenings">Evenings</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="availOncall" name="availability" value="oncall" ${data.availability && data.availability.includes('oncall') ? 'checked' : ''}>
                                <label for="availOncall">On-call Emergency</label>
                            </div>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="hoursAvailable">Hours per Week Available <span class="required">*</span></label>
                            <input type="number" id="hoursAvailable" name="hoursAvailable" min="0" max="40" required value="${data.hoursAvailable || ''}">
                            <div class="error-text"></div>
                        </div>

                        <div class="form-group">
                            <label for="vehicleAccess">Vehicle Access <span class="required">*</span></label>
                            <select id="vehicleAccess" name="vehicleAccess" required>
                                <option value="">Select Option</option>
                                <option value="own_vehicle" ${data.vehicleAccess === 'own_vehicle' ? 'selected' : ''}>Own Vehicle</option>
                                <option value="needs_transport" ${data.vehicleAccess === 'needs_transport' ? 'selected' : ''}>Need Transport</option>
                                <option value="public_transit" ${data.vehicleAccess === 'public_transit' ? 'selected' : ''}>Public Transit</option>
                            </select>
                            <div class="error-text"></div>
                        </div>
                    </div>

                    <div id="vehicleDetails" class="conditional-field ${data.vehicleAccess === 'own_vehicle' ? '' : 'hidden'}">
                        <div class="form-row">
                            <div class="form-group">
                                <label for="vehicleMake">Vehicle Make/Model</label>
                                <input type="text" id="vehicleMake" name="vehicleMake" placeholder="e.g., Toyota Corolla" value="${data.vehicleMake || ''}">
                            </div>

                            <div class="form-group">
                                <label for="vehiclePlate">License Plate</label>
                                <input type="text" id="vehiclePlate" name="vehiclePlate" value="${data.vehiclePlate || ''}">
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="insurance">Insurance Status</label>
                            <input type="text" id="insurance" name="insurance" placeholder="e.g., Active, Expires: 12/2025" value="${data.insurance || ''}">
                        </div>
                    </div>
                </div>

                <!-- ROLE SELECTION -->
                <div class="form-section">
                    <div class="form-section-title">ROLE SELECTION</div>

                    <div class="form-group">
                        <label>Select Your Roles <span class="required">*</span></label>
                        <div class="checkbox-group">
                            <div class="checkbox-item">
                                <input type="checkbox" id="roleCourier" name="roles" value="blood_courier" ${data.roles && data.roles.includes('blood_courier') ? 'checked' : ''}>
                                <label for="roleCourier">Blood Courier (transport blood products)</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="roleDonorSupport" name="roles" value="donor_support" ${data.roles && data.roles.includes('donor_support') ? 'checked' : ''}>
                                <label for="roleDonorSupport">Donor Support (assist during donation)</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="roleOutreach" name="roles" value="outreach" ${data.roles && data.roles.includes('outreach') ? 'checked' : ''}>
                                <label for="roleOutreach">Community Outreach (recruit donors)</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="roleLiaison" name="roles" value="liaison" ${data.roles && data.roles.includes('liaison') ? 'checked' : ''}>
                                <label for="roleLiaison">Patient Liaison (support patients)</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="roleInventory" name="roles" value="inventory" ${data.roles && data.roles.includes('inventory') ? 'checked' : ''}>
                                <label for="roleInventory">Inventory Management (manage stock)</label>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- BACKGROUND & COMPLIANCE -->
                <div class="form-section">
                    <div class="form-section-title">BACKGROUND & COMPLIANCE</div>

                    <div class="form-group">
                        <div class="checkbox-item">
                            <input type="checkbox" id="backgroundCheck" name="backgroundCheck" required ${data.backgroundCheck ? 'checked' : ''}>
                            <label for="backgroundCheck">I consent to background check verification <span class="required">*</span></label>
                        </div>
                    </div>

                    <div class="form-group">
                        <label>Are you an eligible blood donor?</label>
                        <div class="checkbox-group">
                            <div class="checkbox-item">
                                <input type="radio" id="donorEligibleYes" name="donorEligible" value="yes" ${data.donorEligible === 'yes' ? 'checked' : ''}>
                                <label for="donorEligibleYes">Yes</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="radio" id="donorEligibleNo" name="donorEligible" value="no" ${data.donorEligible === 'no' ? 'checked' : ''}>
                                <label for="donorEligibleNo">No</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="radio" id="donorEligibleUnsure" name="donorEligible" value="unsure" ${data.donorEligible === 'unsure' ? 'checked' : ''}>
                                <label for="donorEligibleUnsure">Unsure</label>
                            </div>
                        </div>
                    </div>

                    <div class="form-group">
                        <div class="checkbox-item">
                            <input type="checkbox" id="firstAid" name="firstAid" ${data.firstAid ? 'checked' : ''}>
                            <label for="firstAid">First Aid Certification</label>
                        </div>
                    </div>

                    <div class="form-group">
                        <div class="checkbox-item">
                            <input type="checkbox" id="foodHandling" name="foodHandling" ${data.foodHandling ? 'checked' : ''}>
                            <label for="foodHandling">Food Handling Certification</label>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="emergencyContactName">Emergency Contact Name <span class="required">*</span></label>
                            <input type="text" id="emergencyContactName" name="emergencyContactName" required value="${data.emergencyContactName || ''}">
                            <div class="error-text"></div>
                        </div>

                        <div class="form-group">
                            <label for="emergencyContactPhone">Emergency Contact Phone <span class="required">*</span></label>
                            <input type="tel" id="emergencyContactPhone" name="emergencyContactPhone" required value="${data.emergencyContactPhone || ''}">
                            <div class="error-text"></div>
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="emergencyContactRelation">Relationship to You <span class="required">*</span></label>
                        <input type="text" id="emergencyContactRelation" name="emergencyContactRelation" placeholder="e.g., Spouse, Parent, Friend" required value="${data.emergencyContactRelation || ''}">
                        <div class="error-text"></div>
                    </div>
                </div>

                <!-- MOTIVATION & REFERENCES -->
                <div class="form-section">
                    <div class="form-section-title">MOTIVATION & REFERENCES</div>

                    <div class="form-group">
                        <label for="motivation">Why do you want to volunteer?</label>
                        <textarea id="motivation" name="motivation" placeholder="Tell us about your motivation..." rows="4">${data.motivation || ''}</textarea>
                    </div>

                    <div class="form-group">
                        <label for="reference1Name">Reference 1 Name</label>
                        <input type="text" id="reference1Name" name="reference1Name" value="${data.reference1Name || ''}">
                    </div>

                    <div class="form-group">
                        <label for="reference1Email">Reference 1 Email</label>
                        <input type="email" id="reference1Email" name="reference1Email" value="${data.reference1Email || ''}">
                    </div>

                    <div class="form-group">
                        <label for="reference2Name">Reference 2 Name</label>
                        <input type="text" id="reference2Name" name="reference2Name" value="${data.reference2Name || ''}">
                    </div>

                    <div class="form-group">
                        <label for="reference2Email">Reference 2 Email</label>
                        <input type="email" id="reference2Email" name="reference2Email" value="${data.reference2Email || ''}">
                    </div>
                </div>

                <!-- FILE UPLOAD -->
                <div class="form-section">
                    <div class="form-section-title">CERTIFICATIONS</div>

                    <div class="form-group">
                        <label for="resume">Resume/CV</label>
                        <div class="file-upload-area" id="fileUploadArea">
                            <div class="file-upload-icon">📄</div>
                            <div class="file-upload-text">Drag & Drop File or Click to Upload</div>
                            <input type="file" id="resume" name="resume" accept=".pdf,.doc,.docx">
                        </div>
                        <div id="fileName" class="helper-text-form">${data.resume ? '✓ ' + data.resume : ''}</div>
                    </div>
                </div>

                <!-- LEGAL & AGREEMENTS -->
                <div class="form-section">
                    <div class="form-section-title">LEGAL & AGREEMENTS</div>

                    <div class="form-group">
                        <div class="checkbox-item">
                            <input type="checkbox" id="responsibilities" name="responsibilities" required ${data.responsibilities ? 'checked' : ''}>
                            <label for="responsibilities">I acknowledge volunteer responsibilities and code of conduct <span class="required">*</span></label>
                        </div>
                    </div>

                    <div class="form-group">
                        <div class="checkbox-item">
                            <input type="checkbox" id="confidentiality" name="confidentiality" required ${data.confidentiality ? 'checked' : ''}>
                            <label for="confidentiality">I agree to strict confidentiality of patient data <span class="required">*</span></label>
                        </div>
                    </div>

                    <div class="form-group">
                        <div class="checkbox-item">
                            <input type="checkbox" id="dataPrivacy" name="dataPrivacy" required ${data.dataPrivacy ? 'checked' : ''}>
                            <label for="dataPrivacy">I consent to data privacy and processing <span class="required">*</span></label>
                        </div>
                    </div>
                </div>

                <!-- FORM ACTIONS -->
                <div class="form-actions">
                    <button type="button" class="btn btn-secondary" onclick="app.showRoleSelection()">Back</button>
                    <button type="submit" class="btn btn-primary">Submit Application</button>
                </div>
            </form>
        `;

        return html;
    },

    /**
     * Attach event listeners
     */
    attachEventListeners() {
        const form = document.getElementById('volunteerForm');
        if (form) {
            form.addEventListener('submit', (e) => this.handleSubmit(e));

            // Vehicle access conditional field
            const vehicleSelect = document.getElementById('vehicleAccess');
            if (vehicleSelect) {
                vehicleSelect.addEventListener('change', (e) => {
                    const vehicleDetails = document.getElementById('vehicleDetails');
                    if (e.target.value === 'own_vehicle') {
                        vehicleDetails.classList.remove('hidden');
                    } else {
                        vehicleDetails.classList.add('hidden');
                    }
                });
            }

            // File upload
            const fileUploadArea = document.getElementById('fileUploadArea');
            const fileInput = document.getElementById('resume');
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

        const serviceAreas = Array.from(document.querySelectorAll('input[name="serviceAreas"]:checked')).map(el => el.value);
        const availability = Array.from(document.querySelectorAll('input[name="availability"]:checked')).map(el => el.value);
        const roles = Array.from(document.querySelectorAll('input[name="roles"]:checked')).map(el => el.value);

        const formData = {
            userId: Storage.getCurrentUser().id,
            fullName: document.getElementById('fullName').value,
            dateOfBirth: document.getElementById('dateOfBirth').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            preferredLanguage: document.getElementById('preferredLanguage').value,
            serviceAreas: serviceAreas,
            availability: availability,
            hoursAvailable: document.getElementById('hoursAvailable').value,
            vehicleAccess: document.getElementById('vehicleAccess').value,
            vehicleMake: document.getElementById('vehicleMake').value,
            vehiclePlate: document.getElementById('vehiclePlate').value,
            insurance: document.getElementById('insurance').value,
            roles: roles,
            backgroundCheck: document.getElementById('backgroundCheck').checked,
            donorEligible: document.querySelector('input[name="donorEligible"]:checked')?.value || '',
            firstAid: document.getElementById('firstAid').checked,
            foodHandling: document.getElementById('foodHandling').checked,
            emergencyContactName: document.getElementById('emergencyContactName').value,
            emergencyContactPhone: document.getElementById('emergencyContactPhone').value,
            emergencyContactRelation: document.getElementById('emergencyContactRelation').value,
            motivation: document.getElementById('motivation').value,
            reference1Name: document.getElementById('reference1Name').value,
            reference1Email: document.getElementById('reference1Email').value,
            reference2Name: document.getElementById('reference2Name').value,
            reference2Email: document.getElementById('reference2Email').value,
            resume: document.getElementById('resume').files[0]?.name || '',
            responsibilities: document.getElementById('responsibilities').checked,
            confidentiality: document.getElementById('confidentiality').checked,
            dataPrivacy: document.getElementById('dataPrivacy').checked
        };

        // Validate required fields
        if (!this.validateForm(formData)) {
            return;
        }

        // Save volunteer data
        if (this.currentVolunteerId && this.isEditMode) {
            Storage.updateVolunteer(this.currentVolunteerId, formData);
        } else {
            const volunteer = Storage.addVolunteer(formData);
            this.currentVolunteerId = volunteer.id;
        }

        this.isEditMode = false;
        this.init();
        this.showSuccessMessage('Application submitted successfully!');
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

        if (!data.email.trim()) {
            this.showFieldError('email', 'Email is required');
            isValid = false;
        }

        if (!data.phone.trim()) {
            this.showFieldError('phone', 'Phone is required');
            isValid = false;
        }

        if (data.serviceAreas.length === 0) {
            alert('Please select at least one service area');
            isValid = false;
        }

        if (data.availability.length === 0) {
            alert('Please select at least one availability option');
            isValid = false;
        }

        if (!data.hoursAvailable || data.hoursAvailable < 0) {
            this.showFieldError('hoursAvailable', 'Valid hours are required');
            isValid = false;
        }

        if (!data.vehicleAccess) {
            this.showFieldError('vehicleAccess', 'Vehicle access option is required');
            isValid = false;
        }

        if (data.roles.length === 0) {
            alert('Please select at least one role');
            isValid = false;
        }

        if (!data.emergencyContactName.trim()) {
            this.showFieldError('emergencyContactName', 'Emergency contact name is required');
            isValid = false;
        }

        if (!data.emergencyContactPhone.trim()) {
            this.showFieldError('emergencyContactPhone', 'Emergency contact phone is required');
            isValid = false;
        }

        if (!data.emergencyContactRelation.trim()) {
            this.showFieldError('emergencyContactRelation', 'Emergency contact relationship is required');
            isValid = false;
        }

        if (!data.backgroundCheck || !data.responsibilities || !data.confidentiality || !data.dataPrivacy) {
            alert('Please accept all agreements and checkboxes');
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
