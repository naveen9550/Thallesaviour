/**
 * Patient Module
 * Handles patient/requester form and data management
 */

const PATIENT_MODULE = {
    currentPatientId: null,
    isEditMode: false,

    /**
     * Initialize patient form
     */
    init() {
        const user = Storage.getCurrentUser();
        if (!user || user.role !== 'patient') return;

        const existingPatient = Storage.getPatientByUserId(user.id);
        const container = document.getElementById('dashboardContent');

        if (existingPatient) {
            this.currentPatientId = existingPatient.id;
            container.innerHTML = this.renderPatientForm(existingPatient, true);
        } else {
            container.innerHTML = this.renderPatientForm(null, false);
        }

        this.attachEventListeners();
    },

    /**
     * Render patient form
     */
    renderPatientForm(patient = null, hasData = false) {
        const data = patient || {};

        let html = `
            <div class="form-container">
                <h1 class="form-title">Blood Request Form</h1>
        `;

        if (hasData && !this.isEditMode) {
            html += `
                <div class="data-display">
                    <div class="data-display-title">Your Request Details</div>
                    <div class="data-items">
                        <div class="data-item">
                            <div class="data-item-label">Hospital/Institution</div>
                            <div class="data-item-value">${data.institutionName || 'N/A'}</div>
                        </div>
                        <div class="data-item">
                            <div class="data-item-label">Medical License Number</div>
                            <div class="data-item-value">${data.licenseNumber || 'N/A'}</div>
                        </div>
                        <div class="data-item">
                            <div class="data-item-label">Contact Person</div>
                            <div class="data-item-value">${data.contactPerson || 'N/A'}</div>
                        </div>
                        <div class="data-item">
                            <div class="data-item-label">Patient ID</div>
                            <div class="data-item-value">${data.patientId || 'N/A'}</div>
                        </div>
                        <div class="data-item">
                            <div class="data-item-label">Blood Type Needed</div>
                            <div class="data-item-value">${data.bloodTypeNeeded || 'N/A'}</div>
                        </div>
                        <div class="data-item">
                            <div class="data-item-label">Units Required</div>
                            <div class="data-item-value">${data.unitsRequired || 'N/A'}</div>
                        </div>
                        <div class="data-item">
                            <div class="data-item-label">Urgency Level</div>
                            <div class="data-item-value">${data.urgencyLevel || 'N/A'}</div>
                        </div>
                        <div class="data-item">
                            <div class="data-item-label">Clinical Reason</div>
                            <div class="data-item-value">${data.clinicalReason || 'N/A'}</div>
                        </div>
                    </div>
                </div>
                <div class="form-actions">
                    <button class="btn btn-secondary" onclick="PATIENT_MODULE.toggleEditMode()">Edit Request</button>
                </div>
            </div>
            `;
            return html;
        }

        html += `
            <form id="patientForm">
                <!-- HOSPITAL/INSTITUTION DETAILS -->
                <div class="form-section">
                    <div class="form-section-title">HOSPITAL/INSTITUTION DETAILS</div>

                    <div class="form-group">
                        <label for="institutionName">Hospital/Institution Name <span class="required">*</span></label>
                        <input type="text" id="institutionName" name="institutionName" required value="${data.institutionName || ''}">
                        <div class="error-text"></div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="licenseNumber">Medical License Number <span class="required">*</span></label>
                            <input type="text" id="licenseNumber" name="licenseNumber" required value="${data.licenseNumber || ''}">
                            <div class="error-text"></div>
                        </div>

                        <div class="form-group">
                            <label for="contactPerson">Contact Person Name <span class="required">*</span></label>
                            <input type="text" id="contactPerson" name="contactPerson" required value="${data.contactPerson || ''}">
                            <div class="error-text"></div>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="contactEmail">Contact Email <span class="required">*</span></label>
                            <input type="email" id="contactEmail" name="contactEmail" required value="${data.contactEmail || ''}">
                            <div class="error-text"></div>
                        </div>

                        <div class="form-group">
                            <label for="contactPhone">Contact Phone <span class="required">*</span></label>
                            <input type="tel" id="contactPhone" name="contactPhone" required value="${data.contactPhone || ''}">
                            <div class="error-text"></div>
                        </div>
                    </div>
                </div>

                <!-- PATIENT INFORMATION -->
                <div class="form-section">
                    <div class="form-section-title">PATIENT INFORMATION</div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="patientId">Patient ID / Medical Record Number <span class="required">*</span></label>
                            <input type="text" id="patientId" name="patientId" required value="${data.patientId || ''}">
                            <p class="helper-text-form">Masked display for privacy</p>
                            <div class="error-text"></div>
                        </div>

                        <div class="form-group">
                            <label for="bloodTypeNeeded">Blood Type Needed <span class="required">*</span></label>
                            <select id="bloodTypeNeeded" name="bloodTypeNeeded" required>
                                <option value="">Select Blood Type</option>
                                <option value="O+" ${data.bloodTypeNeeded === 'O+' ? 'selected' : ''}>O+</option>
                                <option value="O-" ${data.bloodTypeNeeded === 'O-' ? 'selected' : ''}>O-</option>
                                <option value="A+" ${data.bloodTypeNeeded === 'A+' ? 'selected' : ''}>A+</option>
                                <option value="A-" ${data.bloodTypeNeeded === 'A-' ? 'selected' : ''}>A-</option>
                                <option value="B+" ${data.bloodTypeNeeded === 'B+' ? 'selected' : ''}>B+</option>
                                <option value="B-" ${data.bloodTypeNeeded === 'B-' ? 'selected' : ''}>B-</option>
                                <option value="AB+" ${data.bloodTypeNeeded === 'AB+' ? 'selected' : ''}>AB+</option>
                                <option value="AB-" ${data.bloodTypeNeeded === 'AB-' ? 'selected' : ''}>AB-</option>
                            </select>
                            <div class="error-text"></div>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="unitsRequired">Units Required <span class="required">*</span></label>
                            <input type="number" id="unitsRequired" name="unitsRequired" min="1" max="10" required value="${data.unitsRequired || ''}">
                            <div class="error-text"></div>
                        </div>

                        <div class="form-group">
                            <label>Blood Products <span class="required">*</span></label>
                            <div class="checkbox-group">
                                <div class="checkbox-item">
                                    <input type="checkbox" id="wholeBlood" name="bloodProducts" value="whole_blood" ${data.bloodProducts && data.bloodProducts.includes('whole_blood') ? 'checked' : ''}>
                                    <label for="wholeBlood">Whole Blood</label>
                                </div>
                                <div class="checkbox-item">
                                    <input type="checkbox" id="redCells" name="bloodProducts" value="red_cells" ${data.bloodProducts && data.bloodProducts.includes('red_cells') ? 'checked' : ''}>
                                    <label for="redCells">Red Cells</label>
                                </div>
                                <div class="checkbox-item">
                                    <input type="checkbox" id="plasma" name="bloodProducts" value="plasma" ${data.bloodProducts && data.bloodProducts.includes('plasma') ? 'checked' : ''}>
                                    <label for="plasma">Plasma</label>
                                </div>
                                <div class="checkbox-item">
                                    <input type="checkbox" id="platelets" name="bloodProducts" value="platelets" ${data.bloodProducts && data.bloodProducts.includes('platelets') ? 'checked' : ''}>
                                    <label for="platelets">Platelets</label>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- CLINICAL REQUIREMENT -->
                <div class="form-section">
                    <div class="form-section-title">CLINICAL REQUIREMENT</div>

                    <div class="form-group">
                        <label for="urgencyLevel">Urgency Level <span class="required">*</span></label>
                        <div class="checkbox-group">
                            <div class="checkbox-item">
                                <input type="radio" id="urgencyRoutine" name="urgencyLevel" value="routine" ${data.urgencyLevel === 'routine' ? 'checked' : ''} required>
                                <label for="urgencyRoutine">Standard (< 24 hours)</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="radio" id="urgencyUrgent" name="urgencyLevel" value="urgent" ${data.urgencyLevel === 'urgent' ? 'checked' : ''}>
                                <label for="urgencyUrgent">Urgent (< 4 hours)</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="radio" id="urgencyEmergency" name="urgencyLevel" value="emergency" ${data.urgencyLevel === 'emergency' ? 'checked' : ''}>
                                <label for="urgencyEmergency">Emergency (< 30 minutes)</label>
                            </div>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="diagnosisCode">Diagnosis Code (ICD-10) <span class="required">*</span></label>
                            <input type="text" id="diagnosisCode" name="diagnosisCode" placeholder="e.g., I50.9" required value="${data.diagnosisCode || ''}">
                            <div class="error-text"></div>
                        </div>

                        <div class="form-group">
                            <label for="physicianName">Surgeon/Physician Name <span class="required">*</span></label>
                            <input type="text" id="physicianName" name="physicianName" required value="${data.physicianName || ''}">
                            <div class="error-text"></div>
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="clinicalReason">Clinical Reason <span class="required">*</span></label>
                        <textarea id="clinicalReason" name="clinicalReason" placeholder="Describe the clinical reason for blood transfusion..." required>${data.clinicalReason || ''}</textarea>
                        <p class="helper-text-form">50-500 characters</p>
                        <div class="error-text"></div>
                    </div>

                    <div class="form-group">
                        <label for="transfusionDate">Estimated Transfusion Date/Time <span class="required">*</span></label>
                        <input type="datetime-local" id="transfusionDate" name="transfusionDate" required value="${data.transfusionDate || ''}">
                        <div class="error-text"></div>
                    </div>
                </div>

                <!-- DELIVERY REQUIREMENTS -->
                <div class="form-section">
                    <div class="form-section-title">DELIVERY REQUIREMENTS</div>

                    <div class="form-group">
                        <label for="deliveryLocation">Delivery Location <span class="required">*</span></label>
                        <input type="text" id="deliveryLocation" name="deliveryLocation" placeholder="Enter full address" required value="${data.deliveryLocation || ''}">
                        <div class="error-text"></div>
                    </div>

                    <div class="form-group">
                        <label>Special Handling</label>
                        <div class="checkbox-group">
                            <div class="checkbox-item">
                                <input type="checkbox" id="coldChain" name="specialHandling" value="cold_chain" ${data.specialHandling && data.specialHandling.includes('cold_chain') ? 'checked' : ''}>
                                <label for="coldChain">Cold Chain</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="sterile" name="specialHandling" value="sterile" ${data.specialHandling && data.specialHandling.includes('sterile') ? 'checked' : ''}>
                                <label for="sterile">Sterile</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="refrigerated" name="specialHandling" value="refrigerated" ${data.specialHandling && data.specialHandling.includes('refrigerated') ? 'checked' : ''}>
                                <label for="refrigerated">Refrigerated</label>
                            </div>
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="alternateContact">Alternate Contact Phone</label>
                        <input type="tel" id="alternateContact" name="alternateContact" value="${data.alternateContact || ''}">
                    </div>
                </div>

                <!-- FILE UPLOAD -->
                <div class="form-section">
                    <div class="form-section-title">MEDICAL DOCUMENTATION</div>

                    <div class="form-group">
                        <label for="prescription">Medical Prescription</label>
                        <div class="file-upload-area" id="fileUploadArea">
                            <div class="file-upload-icon">📄</div>
                            <div class="file-upload-text">Drag & Drop File or Click to Upload</div>
                            <input type="file" id="prescription" name="prescription" accept=".pdf,.jpg,.png,.jpeg">
                        </div>
                        <div id="fileName" class="helper-text-form">${data.prescription ? '✓ ' + data.prescription : ''}</div>
                    </div>
                </div>

                <!-- COMPLIANCE -->
                <div class="form-section">
                    <div class="form-section-title">COMPLIANCE</div>

                    <div class="form-group">
                        <div class="checkbox-item">
                            <input type="checkbox" id="institutionVerify" name="institutionVerify" required ${data.institutionVerify ? 'checked' : ''}>
                            <label for="institutionVerify">I verify that this institution is registered and authorized <span class="required">*</span></label>
                        </div>
                    </div>

                    <div class="form-group">
                        <div class="checkbox-item">
                            <input type="checkbox" id="screeningAck" name="screeningAck" required ${data.screeningAck ? 'checked' : ''}>
                            <label for="screeningAck">I acknowledge blood screening requirements <span class="required">*</span></label>
                        </div>
                    </div>
                </div>

                <!-- FORM ACTIONS -->
                <div class="form-actions">
                    <button type="button" class="btn btn-secondary" onclick="app.showRoleSelection()">Back</button>
                    <button type="submit" class="btn btn-primary">Submit Blood Request</button>
                </div>
            </form>
        `;

        return html;
    },

    /**
     * Attach event listeners
     */
    attachEventListeners() {
        const form = document.getElementById('patientForm');
        if (form) {
            form.addEventListener('submit', (e) => this.handleSubmit(e));

            // File upload
            const fileUploadArea = document.getElementById('fileUploadArea');
            const fileInput = document.getElementById('prescription');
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

        const bloodProducts = Array.from(document.querySelectorAll('input[name="bloodProducts"]:checked')).map(el => el.value);
        const specialHandling = Array.from(document.querySelectorAll('input[name="specialHandling"]:checked')).map(el => el.value);

        const formData = {
            userId: Storage.getCurrentUser().id,
            institutionName: document.getElementById('institutionName').value,
            licenseNumber: document.getElementById('licenseNumber').value,
            contactPerson: document.getElementById('contactPerson').value,
            contactEmail: document.getElementById('contactEmail').value,
            contactPhone: document.getElementById('contactPhone').value,
            patientId: document.getElementById('patientId').value,
            bloodTypeNeeded: document.getElementById('bloodTypeNeeded').value,
            unitsRequired: document.getElementById('unitsRequired').value,
            bloodProducts: bloodProducts,
            urgencyLevel: document.querySelector('input[name="urgencyLevel"]:checked').value,
            diagnosisCode: document.getElementById('diagnosisCode').value,
            physicianName: document.getElementById('physicianName').value,
            clinicalReason: document.getElementById('clinicalReason').value,
            transfusionDate: document.getElementById('transfusionDate').value,
            deliveryLocation: document.getElementById('deliveryLocation').value,
            specialHandling: specialHandling,
            alternateContact: document.getElementById('alternateContact').value,
            prescription: document.getElementById('prescription').files[0]?.name || '',
            institutionVerify: document.getElementById('institutionVerify').checked,
            screeningAck: document.getElementById('screeningAck').checked
        };

        // Validate required fields
        if (!this.validateForm(formData)) {
            return;
        }

        // Save patient data
        if (this.currentPatientId && this.isEditMode) {
            Storage.updatePatient(this.currentPatientId, formData);
        } else {
            const patient = Storage.addPatient(formData);
            this.currentPatientId = patient.id;
        }

        this.isEditMode = false;
        this.init();
        this.showSuccessMessage('Blood request submitted successfully!');
    },

    /**
     * Validate form
     */
    validateForm(data) {
        let isValid = true;

        if (!data.institutionName.trim()) {
            this.showFieldError('institutionName', 'Institution name is required');
            isValid = false;
        }

        if (!data.licenseNumber.trim()) {
            this.showFieldError('licenseNumber', 'License number is required');
            isValid = false;
        }

        if (!data.contactPerson.trim()) {
            this.showFieldError('contactPerson', 'Contact person is required');
            isValid = false;
        }

        if (!data.contactEmail.trim()) {
            this.showFieldError('contactEmail', 'Email is required');
            isValid = false;
        }

        if (!data.patientId.trim()) {
            this.showFieldError('patientId', 'Patient ID is required');
            isValid = false;
        }

        if (!data.bloodTypeNeeded) {
            this.showFieldError('bloodTypeNeeded', 'Blood type is required');
            isValid = false;
        }

        if (!data.unitsRequired || data.unitsRequired < 1) {
            this.showFieldError('unitsRequired', 'Units required must be at least 1');
            isValid = false;
        }

        if (data.bloodProducts.length === 0) {
            alert('Please select at least one blood product type');
            isValid = false;
        }

        if (!data.diagnosisCode.trim()) {
            this.showFieldError('diagnosisCode', 'Diagnosis code is required');
            isValid = false;
        }

        if (!data.clinicalReason.trim() || data.clinicalReason.length < 50) {
            this.showFieldError('clinicalReason', 'Clinical reason must be at least 50 characters');
            isValid = false;
        }

        if (!data.transfusionDate) {
            this.showFieldError('transfusionDate', 'Transfusion date is required');
            isValid = false;
        }

        if (!data.deliveryLocation.trim()) {
            this.showFieldError('deliveryLocation', 'Delivery location is required');
            isValid = false;
        }

        if (!data.institutionVerify || !data.screeningAck) {
            alert('Please accept all compliance requirements');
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
