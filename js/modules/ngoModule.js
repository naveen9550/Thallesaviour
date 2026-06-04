/**
 * NGO Module
 * Handles NGO/Partner Bank registration form and data management
 */

const NGO_MODULE = {
    currentNgoId: null,
    isEditMode: false,

    /**
     * Initialize NGO form
     */
    init() {
        const user = Storage.getCurrentUser();
        if (!user || user.role !== 'ngo') return;

        const existingNgo = Storage.getNGOByUserId(user.id);
        const container = document.getElementById('dashboardContent');

        if (existingNgo) {
            this.currentNgoId = existingNgo.id;
            container.innerHTML = this.renderNGOForm(existingNgo, true);
        } else {
            container.innerHTML = this.renderNGOForm(null, false);
        }

        this.attachEventListeners();
    },

    /**
     * Render NGO form
     */
    renderNGOForm(ngo = null, hasData = false) {
        const data = ngo || {};

        let html = `
            <div class="form-container">
                <h1 class="form-title">NGO / Partner Bank Integration Form</h1>
        `;

        if (hasData && !this.isEditMode) {
            html += `
                <div class="data-display">
                    <div class="data-display-title">Your Organization Details</div>
                    <div class="data-items">
                        <div class="data-item">
                            <div class="data-item-label">Organization Name</div>
                            <div class="data-item-value">${data.organizationName || 'N/A'}</div>
                        </div>
                        <div class="data-item">
                            <div class="data-item-label">Organization Type</div>
                            <div class="data-item-value">${data.organizationType || 'N/A'}</div>
                        </div>
                        <div class="data-item">
                            <div class="data-item-label">Registration Number</div>
                            <div class="data-item-value">${data.registrationNumber || 'N/A'}</div>
                        </div>
                        <div class="data-item">
                            <div class="data-item-label">Director Name</div>
                            <div class="data-item-value">${data.directorName || 'N/A'}</div>
                        </div>
                        <div class="data-item">
                            <div class="data-item-label">Headquarters Address</div>
                            <div class="data-item-value">${data.headquartersAddress || 'N/A'}</div>
                        </div>
                        <div class="data-item">
                            <div class="data-item-label">Storage Capacity</div>
                            <div class="data-item-value">${data.storageCapacity || 'N/A'} units</div>
                        </div>
                        <div class="data-item">
                            <div class="data-item-label">API Integration Type</div>
                            <div class="data-item-value">${data.apiIntegrationType || 'N/A'}</div>
                        </div>
                        <div class="data-item">
                            <div class="data-item-label">SLA Response Time</div>
                            <div class="data-item-value">${data.slaResponseTime || 'N/A'} minutes</div>
                        </div>
                    </div>
                </div>
                <div class="form-actions">
                    <button class="btn btn-secondary" onclick="NGO_MODULE.toggleEditMode()">Edit Profile</button>
                </div>
            </div>
            `;
            return html;
        }

        html += `
            <form id="ngoForm">
                <!-- ORGANIZATION DETAILS -->
                <div class="form-section">
                    <div class="form-section-title">ORGANIZATION DETAILS</div>

                    <div class="form-group">
                        <label for="organizationName">Organization Name <span class="required">*</span></label>
                        <input type="text" id="organizationName" name="organizationName" required value="${data.organizationName || ''}">
                        <div class="error-text"></div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="organizationType">Organization Type <span class="required">*</span></label>
                            <select id="organizationType" name="organizationType" required>
                                <option value="">Select Type</option>
                                <option value="blood_bank" ${data.organizationType === 'blood_bank' ? 'selected' : ''}>Blood Bank</option>
                                <option value="ngo" ${data.organizationType === 'ngo' ? 'selected' : ''}>NGO</option>
                                <option value="hospital" ${data.organizationType === 'hospital' ? 'selected' : ''}>Hospital</option>
                                <option value="testing_lab" ${data.organizationType === 'testing_lab' ? 'selected' : ''}>Testing Lab</option>
                                <option value="regional_distributor" ${data.organizationType === 'regional_distributor' ? 'selected' : ''}>Regional Distributor</option>
                            </select>
                            <div class="error-text"></div>
                        </div>

                        <div class="form-group">
                            <label for="registrationNumber">Registration Number <span class="required">*</span></label>
                            <input type="text" id="registrationNumber" name="registrationNumber" required value="${data.registrationNumber || ''}">
                            <div class="error-text"></div>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="licenseNumber">License Number <span class="required">*</span></label>
                            <input type="text" id="licenseNumber" name="licenseNumber" required value="${data.licenseNumber || ''}">
                            <div class="error-text"></div>
                        </div>

                        <div class="form-group">
                            <label for="businessFocus">Primary Business Focus <span class="required">*</span></label>
                            <textarea id="businessFocus" name="businessFocus" placeholder="Describe your organization's focus..." required>${data.businessFocus || ''}</textarea>
                            <div class="error-text"></div>
                        </div>
                    </div>
                </div>

                <!-- CONTACT INFORMATION -->
                <div class="form-section">
                    <div class="form-section-title">CONTACT INFORMATION</div>

                    <div class="form-group">
                        <label for="directorName">Director/Manager Name <span class="required">*</span></label>
                        <input type="text" id="directorName" name="directorName" required value="${data.directorName || ''}">
                        <div class="error-text"></div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="directorEmail">Director Email <span class="required">*</span></label>
                            <input type="email" id="directorEmail" name="directorEmail" required value="${data.directorEmail || ''}">
                            <div class="error-text"></div>
                        </div>

                        <div class="form-group">
                            <label for="directorPhone">Director Phone <span class="required">*</span></label>
                            <input type="tel" id="directorPhone" name="directorPhone" required value="${data.directorPhone || ''}">
                            <div class="error-text"></div>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="secondaryContactName">Secondary Contact Name</label>
                            <input type="text" id="secondaryContactName" name="secondaryContactName" value="${data.secondaryContactName || ''}">
                        </div>

                        <div class="form-group">
                            <label for="secondaryContactEmail">Secondary Contact Email</label>
                            <input type="email" id="secondaryContactEmail" name="secondaryContactEmail" value="${data.secondaryContactEmail || ''}">
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="website">Website URL</label>
                        <input type="url" id="website" name="website" placeholder="https://example.com" value="${data.website || ''}">
                    </div>
                </div>

                <!-- LOCATION & FACILITY -->
                <div class="form-section">
                    <div class="form-section-title">LOCATION & FACILITY</div>

                    <div class="form-group">
                        <label for="headquartersAddress">Headquarters Address <span class="required">*</span></label>
                        <textarea id="headquartersAddress" name="headquartersAddress" placeholder="Full address..." required>${data.headquartersAddress || ''}</textarea>
                        <div class="error-text"></div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="operatingHoursStart">Operating Hours (Start) <span class="required">*</span></label>
                            <input type="time" id="operatingHoursStart" name="operatingHoursStart" required value="${data.operatingHoursStart || ''}">
                            <div class="error-text"></div>
                        </div>

                        <div class="form-group">
                            <label for="operatingHoursEnd">Operating Hours (End) <span class="required">*</span></label>
                            <input type="time" id="operatingHoursEnd" name="operatingHoursEnd" required value="${data.operatingHoursEnd || ''}">
                            <div class="error-text"></div>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="storageCapacity">Storage Capacity (Units) <span class="required">*</span></label>
                            <input type="number" id="storageCapacity" name="storageCapacity" min="50" required value="${data.storageCapacity || ''}">
                            <p class="helper-text-form">Minimum: 50 units</p>
                            <div class="error-text"></div>
                        </div>

                        <div class="form-group">
                            <label class="toggle-switch">
                                Cold Chain Capable
                                <input type="checkbox" id="coldChainCapable" name="coldChainCapable" ${data.coldChainCapable ? 'checked' : ''}>
                            </label>
                        </div>
                    </div>
                </div>

                <!-- BLOOD INVENTORY & PRODUCTS -->
                <div class="form-section">
                    <div class="form-section-title">BLOOD INVENTORY & PRODUCTS</div>

                    <div class="form-group">
                        <label>Blood Types Held <span class="required">*</span></label>
                        <div class="checkbox-group">
                            <div class="checkbox-item">
                                <input type="checkbox" id="bloodOpos" name="bloodTypes" value="O+" ${data.bloodTypes && data.bloodTypes.includes('O+') ? 'checked' : ''}>
                                <label for="bloodOpos">O+</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="bloodOneg" name="bloodTypes" value="O-" ${data.bloodTypes && data.bloodTypes.includes('O-') ? 'checked' : ''}>
                                <label for="bloodOneg">O-</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="bloodApos" name="bloodTypes" value="A+" ${data.bloodTypes && data.bloodTypes.includes('A+') ? 'checked' : ''}>
                                <label for="bloodApos">A+</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="bloodAneg" name="bloodTypes" value="A-" ${data.bloodTypes && data.bloodTypes.includes('A-') ? 'checked' : ''}>
                                <label for="bloodAneg">A-</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="bloodBpos" name="bloodTypes" value="B+" ${data.bloodTypes && data.bloodTypes.includes('B+') ? 'checked' : ''}>
                                <label for="bloodBpos">B+</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="bloodBneg" name="bloodTypes" value="B-" ${data.bloodTypes && data.bloodTypes.includes('B-') ? 'checked' : ''}>
                                <label for="bloodBneg">B-</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="bloodABpos" name="bloodTypes" value="AB+" ${data.bloodTypes && data.bloodTypes.includes('AB+') ? 'checked' : ''}>
                                <label for="bloodABpos">AB+</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="bloodABneg" name="bloodTypes" value="AB-" ${data.bloodTypes && data.bloodTypes.includes('AB-') ? 'checked' : ''}>
                                <label for="bloodABneg">AB-</label>
                            </div>
                        </div>
                    </div>

                    <div class="form-group">
                        <label>Blood Products Offered <span class="required">*</span></label>
                        <div class="checkbox-group">
                            <div class="checkbox-item">
                                <input type="checkbox" id="offerWhole" name="bloodProducts" value="whole_blood" ${data.bloodProducts && data.bloodProducts.includes('whole_blood') ? 'checked' : ''}>
                                <label for="offerWhole">Whole Blood</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="offerPlasma" name="bloodProducts" value="plasma" ${data.bloodProducts && data.bloodProducts.includes('plasma') ? 'checked' : ''}>
                                <label for="offerPlasma">Plasma</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="offerPlatelets" name="bloodProducts" value="platelets" ${data.bloodProducts && data.bloodProducts.includes('platelets') ? 'checked' : ''}>
                                <label for="offerPlatelets">Platelets</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="offerRedCells" name="bloodProducts" value="red_cells" ${data.bloodProducts && data.bloodProducts.includes('red_cells') ? 'checked' : ''}>
                                <label for="offerRedCells">Red Blood Cells</label>
                            </div>
                        </div>
                    </div>

                    <div class="form-group">
                        <label>Screening Capabilities <span class="required">*</span></label>
                        <div class="checkbox-group">
                            <div class="checkbox-item">
                                <input type="checkbox" id="screenHIV" name="screening" value="HIV" ${data.screening && data.screening.includes('HIV') ? 'checked' : ''}>
                                <label for="screenHIV">HIV</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="screenHepB" name="screening" value="Hepatitis B" ${data.screening && data.screening.includes('Hepatitis B') ? 'checked' : ''}>
                                <label for="screenHepB">Hepatitis B</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="screenHepC" name="screening" value="Hepatitis C" ${data.screening && data.screening.includes('Hepatitis C') ? 'checked' : ''}>
                                <label for="screenHepC">Hepatitis C</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="screenSyphilis" name="screening" value="Syphilis" ${data.screening && data.screening.includes('Syphilis') ? 'checked' : ''}>
                                <label for="screenSyphilis">Syphilis</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="screenCOVID" name="screening" value="COVID-19" ${data.screening && data.screening.includes('COVID-19') ? 'checked' : ''}>
                                <label for="screenCOVID">COVID-19</label>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- API INTEGRATION & TECHNICAL -->
                <div class="form-section">
                    <div class="form-section-title">API INTEGRATION & TECHNICAL</div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="apiIntegrationType">API Integration Type <span class="required">*</span></label>
                            <select id="apiIntegrationType" name="apiIntegrationType" required>
                                <option value="">Select Type</option>
                                <option value="rest_api" ${data.apiIntegrationType === 'rest_api' ? 'selected' : ''}>REST API</option>
                                <option value="graphql" ${data.apiIntegrationType === 'graphql' ? 'selected' : ''}>GraphQL</option>
                                <option value="webhooks" ${data.apiIntegrationType === 'webhooks' ? 'selected' : ''}>Webhooks</option>
                                <option value="csv_batch" ${data.apiIntegrationType === 'csv_batch' ? 'selected' : ''}>CSV Batch Upload</option>
                            </select>
                            <div class="error-text"></div>
                        </div>

                        <div class="form-group">
                            <label for="reportingFrequency">Reporting Frequency <span class="required">*</span></label>
                            <select id="reportingFrequency" name="reportingFrequency" required>
                                <option value="">Select Frequency</option>
                                <option value="realtime" ${data.reportingFrequency === 'realtime' ? 'selected' : ''}>Real-time</option>
                                <option value="daily" ${data.reportingFrequency === 'daily' ? 'selected' : ''}>Daily</option>
                                <option value="weekly" ${data.reportingFrequency === 'weekly' ? 'selected' : ''}>Weekly</option>
                                <option value="monthly" ${data.reportingFrequency === 'monthly' ? 'selected' : ''}>Monthly</option>
                            </select>
                            <div class="error-text"></div>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="itContactName">IT Contact Name <span class="required">*</span></label>
                            <input type="text" id="itContactName" name="itContactName" required value="${data.itContactName || ''}">
                            <div class="error-text"></div>
                        </div>

                        <div class="form-group">
                            <label for="itContactEmail">IT Contact Email <span class="required">*</span></label>
                            <input type="email" id="itContactEmail" name="itContactEmail" required value="${data.itContactEmail || ''}">
                            <div class="error-text"></div>
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="itContactPhone">IT Contact Phone <span class="required">*</span></label>
                        <input type="tel" id="itContactPhone" name="itContactPhone" required value="${data.itContactPhone || ''}">
                        <div class="error-text"></div>
                    </div>

                    <div class="form-group">
                        <label class="toggle-switch">
                            Automated Inventory Sync
                            <input type="checkbox" id="autoSync" name="autoSync" ${data.autoSync ? 'checked' : ''}>
                        </label>
                    </div>
                </div>

                <!-- COMPLIANCE & CERTIFICATION -->
                <div class="form-section">
                    <div class="form-section-title">COMPLIANCE & CERTIFICATION</div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="regulatoryBody">Regulatory Body <span class="required">*</span></label>
                            <select id="regulatoryBody" name="regulatoryBody" required>
                                <option value="">Select Body</option>
                                <option value="FDA" ${data.regulatoryBody === 'FDA' ? 'selected' : ''}>FDA</option>
                                <option value="AABB" ${data.regulatoryBody === 'AABB' ? 'selected' : ''}>AABB</option>
                                <option value="National Authority" ${data.regulatoryBody === 'National Authority' ? 'selected' : ''}>National Authority</option>
                                <option value="Other" ${data.regulatoryBody === 'Other' ? 'selected' : ''}>Other</option>
                            </select>
                            <div class="error-text"></div>
                        </div>

                        <div class="form-group">
                            <label for="slaResponseTime">SLA Response Time (minutes) <span class="required">*</span></label>
                            <select id="slaResponseTime" name="slaResponseTime" required>
                                <option value="">Select Time</option>
                                <option value="1440" ${data.slaResponseTime === '1440' ? 'selected' : ''}>24 hours</option>
                                <option value="720" ${data.slaResponseTime === '720' ? 'selected' : ''}>12 hours</option>
                                <option value="240" ${data.slaResponseTime === '240' ? 'selected' : ''}>4 hours</option>
                                <option value="60" ${data.slaResponseTime === '60' ? 'selected' : ''}>1 hour</option>
                            </select>
                            <div class="error-text"></div>
                        </div>
                    </div>

                    <div class="form-group">
                        <label>Certifications</label>
                        <div class="checkbox-group">
                            <div class="checkbox-item">
                                <input type="checkbox" id="certAABB" name="certifications" value="AABB" ${data.certifications && data.certifications.includes('AABB') ? 'checked' : ''}>
                                <label for="certAABB">AABB Certification</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="certISO" name="certifications" value="ISO9001" ${data.certifications && data.certifications.includes('ISO9001') ? 'checked' : ''}>
                                <label for="certISO">ISO 9001 Certified</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="certGAVI" name="certifications" value="GAVI" ${data.certifications && data.certifications.includes('GAVI') ? 'checked' : ''}>
                                <label for="certGAVI">GAVI Partnership</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="certWHO" name="certifications" value="WHO" ${data.certifications && data.certifications.includes('WHO') ? 'checked' : ''}>
                                <label for="certWHO">WHO Prequalification</label>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- PARTNERSHIP TERMS -->
                <div class="form-section">
                    <div class="form-section-title">PARTNERSHIP TERMS</div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="pricingModel">Pricing Model <span class="required">*</span></label>
                            <select id="pricingModel" name="pricingModel" required>
                                <option value="">Select Model</option>
                                <option value="cost_based" ${data.pricingModel === 'cost_based' ? 'selected' : ''}>Cost-based</option>
                                <option value="margin_based" ${data.pricingModel === 'margin_based' ? 'selected' : ''}>Margin-based</option>
                                <option value="fixed_annual" ${data.pricingModel === 'fixed_annual' ? 'selected' : ''}>Fixed Annual</option>
                                <option value="usage_based" ${data.pricingModel === 'usage_based' ? 'selected' : ''}>Usage-based</option>
                            </select>
                            <div class="error-text"></div>
                        </div>

                        <div class="form-group">
                            <label for="minimumOrder">Minimum Order Quantity (units)</label>
                            <input type="number" id="minimumOrder" name="minimumOrder" min="0" value="${data.minimumOrder || ''}">
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="serviceArea">Geographic Service Area <span class="required">*</span></label>
                        <textarea id="serviceArea" name="serviceArea" placeholder="Describe the geographic area you serve..." required>${data.serviceArea || ''}</textarea>
                        <div class="error-text"></div>
                    </div>

                    <div class="form-group">
                        <label for="dataSharingLevel">Data Sharing Level <span class="required">*</span></label>
                        <div class="checkbox-group">
                            <div class="checkbox-item">
                                <input type="radio" id="dataMini" name="dataSharingLevel" value="minimal" ${data.dataSharingLevel === 'minimal' ? 'checked' : ''} required>
                                <label for="dataMini">Minimal (Aggregated)</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="radio" id="dataStandard" name="dataSharingLevel" value="standard" ${data.dataSharingLevel === 'standard' ? 'checked' : ''}>
                                <label for="dataStandard">Standard (Anonymized)</label>
                            </div>
                            <div class="checkbox-item">
                                <input type="radio" id="dataFull" name="dataSharingLevel" value="full" ${data.dataSharingLevel === 'full' ? 'checked' : ''}>
                                <label for="dataFull">Full (Real-time)</label>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- FILE UPLOAD -->
                <div class="form-section">
                    <div class="form-section-title">LEGAL DOCUMENTS</div>

                    <div class="form-group">
                        <label for="partnershipAgreement">Partnership Agreement <span class="required">*</span></label>
                        <div class="file-upload-area" id="fileUploadArea">
                            <div class="file-upload-icon">📄</div>
                            <div class="file-upload-text">Drag & Drop File or Click to Upload</div>
                            <input type="file" id="partnershipAgreement" name="partnershipAgreement" accept=".pdf" required>
                        </div>
                        <div id="fileName" class="helper-text-form">${data.partnershipAgreement ? '✓ ' + data.partnershipAgreement : ''}</div>
                    </div>
                </div>

                <!-- COMPLIANCE & AGREEMENTS -->
                <div class="form-section">
                    <div class="form-section-title">LEGAL & AGREEMENTS</div>

                    <div class="form-group">
                        <div class="checkbox-item">
                            <input type="checkbox" id="termsConditions" name="termsConditions" required ${data.termsConditions ? 'checked' : ''}>
                            <label for="termsConditions">I agree to the Terms & Conditions <span class="required">*</span></label>
                        </div>
                    </div>

                    <div class="form-group">
                        <div class="checkbox-item">
                            <input type="checkbox" id="dataProtection" name="dataProtection" required ${data.dataProtection ? 'checked' : ''}>
                            <label for="dataProtection">We comply with HIPAA/GDPR data protection <span class="required">*</span></label>
                        </div>
                    </div>

                    <div class="form-group">
                        <div class="checkbox-item">
                            <input type="checkbox" id="qualityAssurance" name="qualityAssurance" required ${data.qualityAssurance ? 'checked' : ''}>
                            <label for="qualityAssurance">We acknowledge quality assurance requirements <span class="required">*</span></label>
                        </div>
                    </div>
                </div>

                <!-- FORM ACTIONS -->
                <div class="form-actions">
                    <button type="button" class="btn btn-secondary" onclick="app.showRoleSelection()">Back</button>
                    <button type="submit" class="btn btn-primary">Generate API Keys & Connect</button>
                </div>
            </form>
        `;

        return html;
    },

    /**
     * Attach event listeners
     */
    attachEventListeners() {
        const form = document.getElementById('ngoForm');
        if (form) {
            form.addEventListener('submit', (e) => this.handleSubmit(e));

            // File upload
            const fileUploadArea = document.getElementById('fileUploadArea');
            const fileInput = document.getElementById('partnershipAgreement');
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

        const bloodTypes = Array.from(document.querySelectorAll('input[name="bloodTypes"]:checked')).map(el => el.value);
        const bloodProducts = Array.from(document.querySelectorAll('input[name="bloodProducts"]:checked')).map(el => el.value);
        const screening = Array.from(document.querySelectorAll('input[name="screening"]:checked')).map(el => el.value);
        const certifications = Array.from(document.querySelectorAll('input[name="certifications"]:checked')).map(el => el.value);

        const formData = {
            userId: Storage.getCurrentUser().id,
            organizationName: document.getElementById('organizationName').value,
            organizationType: document.getElementById('organizationType').value,
            registrationNumber: document.getElementById('registrationNumber').value,
            licenseNumber: document.getElementById('licenseNumber').value,
            businessFocus: document.getElementById('businessFocus').value,
            directorName: document.getElementById('directorName').value,
            directorEmail: document.getElementById('directorEmail').value,
            directorPhone: document.getElementById('directorPhone').value,
            secondaryContactName: document.getElementById('secondaryContactName').value,
            secondaryContactEmail: document.getElementById('secondaryContactEmail').value,
            website: document.getElementById('website').value,
            headquartersAddress: document.getElementById('headquartersAddress').value,
            operatingHoursStart: document.getElementById('operatingHoursStart').value,
            operatingHoursEnd: document.getElementById('operatingHoursEnd').value,
            storageCapacity: document.getElementById('storageCapacity').value,
            coldChainCapable: document.getElementById('coldChainCapable').checked,
            bloodTypes: bloodTypes,
            bloodProducts: bloodProducts,
            screening: screening,
            apiIntegrationType: document.getElementById('apiIntegrationType').value,
            reportingFrequency: document.getElementById('reportingFrequency').value,
            itContactName: document.getElementById('itContactName').value,
            itContactEmail: document.getElementById('itContactEmail').value,
            itContactPhone: document.getElementById('itContactPhone').value,
            autoSync: document.getElementById('autoSync').checked,
            regulatoryBody: document.getElementById('regulatoryBody').value,
            slaResponseTime: document.getElementById('slaResponseTime').value,
            certifications: certifications,
            pricingModel: document.getElementById('pricingModel').value,
            minimumOrder: document.getElementById('minimumOrder').value,
            serviceArea: document.getElementById('serviceArea').value,
            dataSharingLevel: document.querySelector('input[name="dataSharingLevel"]:checked').value,
            partnershipAgreement: document.getElementById('partnershipAgreement').files[0]?.name || '',
            termsConditions: document.getElementById('termsConditions').checked,
            dataProtection: document.getElementById('dataProtection').checked,
            qualityAssurance: document.getElementById('qualityAssurance').checked
        };

        // Validate required fields
        if (!this.validateForm(formData)) {
            return;
        }

        // Save NGO data
        if (this.currentNgoId && this.isEditMode) {
            Storage.updateNGO(this.currentNgoId, formData);
        } else {
            const ngo = Storage.addNGO(formData);
            this.currentNgoId = ngo.id;
        }

        this.isEditMode = false;
        this.init();
        this.showSuccessMessage('Organization profile submitted successfully!');
    },

    /**
     * Validate form
     */
    validateForm(data) {
        let isValid = true;

        if (!data.organizationName.trim()) {
            this.showFieldError('organizationName', 'Organization name is required');
            isValid = false;
        }

        if (!data.organizationType) {
            this.showFieldError('organizationType', 'Organization type is required');
            isValid = false;
        }

        if (!data.registrationNumber.trim()) {
            this.showFieldError('registrationNumber', 'Registration number is required');
            isValid = false;
        }

        if (!data.licenseNumber.trim()) {
            this.showFieldError('licenseNumber', 'License number is required');
            isValid = false;
        }

        if (!data.directorName.trim()) {
            this.showFieldError('directorName', 'Director name is required');
            isValid = false;
        }

        if (!data.directorEmail.trim()) {
            this.showFieldError('directorEmail', 'Director email is required');
            isValid = false;
        }

        if (!data.headquartersAddress.trim()) {
            this.showFieldError('headquartersAddress', 'Address is required');
            isValid = false;
        }

        if (!data.storageCapacity || data.storageCapacity < 50) {
            this.showFieldError('storageCapacity', 'Storage capacity must be at least 50 units');
            isValid = false;
        }

        if (data.bloodTypes.length === 0) {
            alert('Please select at least one blood type');
            isValid = false;
        }

        if (data.bloodProducts.length === 0) {
            alert('Please select at least one blood product');
            isValid = false;
        }

        if (!data.apiIntegrationType) {
            this.showFieldError('apiIntegrationType', 'API type is required');
            isValid = false;
        }

        if (!data.termsConditions || !data.dataProtection || !data.qualityAssurance) {
            alert('Please accept all agreements');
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
