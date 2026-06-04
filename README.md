<<<<<<< HEAD
# Thallesaviour - Blood Donation Ecosystem Platform

A fully-functional, scalable blood donation ecosystem platform built with vanilla HTML, CSS, and JavaScript. Complete OTP-based authentication and forms for Donors, Patients, Volunteers, and NGO Partners.

## Project Structure

```
Thallesaviour/
├── index.html                 # Main HTML file
├── css/
│   └── styles.css            # All styling (dark theme with neon accents)
├── js/
│   ├── app.js                # Main application controller
│   ├── storage.js            # LocalStorage management
│   └── modules/
│       ├── authModule.js     # OTP authentication
│       ├── donorModule.js    # Donor registration form
│       ├── patientModule.js  # Patient/Requester form
│       ├── volunteerModule.js # Volunteer application form
│       └── ngoModule.js      # NGO/Partner Bank form
└── assets/
    └── images/               # (For future image assets)
```

## Features

### 1. **OTP-Based Authentication**
- Phone number entry
- Hardcoded demo OTP: `123456`
- No email/password required
- Clean, frictionless login experience

### 2. **Role Selection**
- 4 distinct user roles available at startup:
  - 🩸 Donor
  - 🏥 Patient/Requester
  - 👥 Volunteer
  - 🏢 NGO/Partner Bank

### 3. **Dynamic Forms**
Each role gets a specialized form:

#### **Donor Form** (18 fields)
- Personal identity verification
- Medical profile (blood type, hemoglobin level)
- Health screening questionnaire
- Ecosystem preferences (location, emergency mobilization)
- Consent & legal agreements

#### **Patient/Requester Form** (16 fields)
- Hospital/institution details
- Patient information & blood requirement
- Clinical justification
- Delivery requirements
- Medical documentation upload
- Compliance verification

#### **Volunteer Application Form** (19 fields)
- Personal information
- Availability & transportation
- Role selection (courier, support, outreach, liaison, inventory)
- Background & compliance
- Motivation & references
- Certifications

#### **NGO/Partner Bank Form** (32 fields)
- Organization details & registration
- Contact information
- Location & facility specifications
- Blood inventory & products
- API integration & technical setup
- Compliance & certifications
- Partnership terms
- Legal documents

### 4. **Data Persistence**
- All data stored in browser's LocalStorage
- Automatic data saving on form submission
- Edit mode for existing entries
- Full data display before editing

### 5. **Data Validation**
- Real-time field validation
- Custom error messages
- Required field enforcement
- Format validation (email, phone, etc.)
- Conditional field logic

### 6. **User Experience**
- Minimalist dark theme with neon accents (#00d4ff primary)
- Smooth animations & transitions
- Mobile-responsive design
- Frosted glass effect styling
- Clear visual hierarchy

## How to Use

### 1. **Open the Application**
```bash
# Simply open in any modern web browser
open index.html
# or
# Right-click on index.html → Open with Browser
```

### 2. **Select a Role**
- Click on any of the 4 role cards (Donor, Patient, Volunteer, NGO)

### 3. **Login with OTP**
- Enter a phone number (any format, minimum 10 digits)
- Click "Send OTP"
- Enter the demo OTP: `123456`
- Click "Verify OTP"

### 4. **Fill Out Your Form**
- Complete all required fields (marked with *)
- Conditional fields appear based on your answers
- Upload files (mock storage, filenames saved)
- Review your data before submission

### 5. **Submit & Edit**
- Click "Submit & Save Profile" to save
- View your saved data on the dashboard
- Click "Edit Profile" to modify
- Logout anytime to return to role selection

## Data Storage

All data is stored in **LocalStorage** with the following keys:
- `thallesaviour_users` - User accounts
- `thallesaviour_donors` - Donor records
- `thallesaviour_patients` - Patient requests
- `thallesaviour_volunteers` - Volunteer applications
- `thallesaviour_ngos` - NGO partnerships

**To clear all data:**
```javascript
// Open DevTools Console (F12)
localStorage.clear();
location.reload();
```

## Demo OTP
- **Phone:** Any phone number (minimum 10 digits)
- **OTP:** `123456`

## Form Validation Rules

### Donor Form
- Age must be between 18-65
- Blood type from 8 valid options
- Hemoglobin minimum: 12.5 g/dL
- No donation within 56 days

### Patient Form
- Institution must be authorized
- Units required: 1-10
- Clinical reason minimum 50 characters
- SLA times: Emergency <30min, Urgent <4hrs, Standard <24hrs

### Volunteer Form
- Must be 18+ years old
- At least one service area selected
- At least one role selected
- Emergency contact required and different from applicant

### NGO Form
- Storage capacity minimum 50 units
- At least one blood type & product selected
- SLA response time ≤ 60 minutes for emergency
- All compliance agreements required

## Conditional Fields

Forms include smart conditional logic:
- **Donor:** Illness details expand if "Recent Illness" = Yes
- **Donor:** Disease type expands if "Infectious Disease" = Yes
- **Patient:** Blood products selection required
- **Volunteer:** Vehicle details expand if "Own Vehicle" selected
- **NGO:** All certifications can be selected independently

## File Upload Handling

For 24-hour demo:
- File inputs accept drag & drop
- Filenames are stored (not actual files)
- Display: "✓ filename.pdf"
- Can be upgraded to S3/cloud storage later

## Scalability Notes

This frontend-only architecture is designed to be scalable:

1. **Easy Backend Integration:**
   - All API endpoints defined in comments
   - Ready for REST/GraphQL backend
   - Form data structure matches database schema

2. **Multi-module Architecture:**
   - Each role has independent module
   - Storage layer is abstracted
   - Easy to add new roles/forms

3. **State Management:**
   - LocalStorage can be swapped for IndexedDB
   - Ready for service workers / PWA
   - No framework lock-in

4. **Styling:**
   - Pure CSS (no preprocessor required)
   - CSS variables for theme customization
   - Mobile-first responsive design

5. **Future Enhancements:**
   - Backend API integration
   - Real-time WebSocket updates
   - Advanced matching engine
   - Admin dashboard
   - SMS/email notifications
   - Payment integration

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- **Page Load:** < 1 second
- **Form Render:** < 500ms
- **Data Save:** Instant (LocalStorage)
- **Mobile Optimized:** Tested on all screen sizes

## Security Notes (Development)

⚠️ **This is a frontend-only demo. For production:**
- Implement secure backend API
- Use HTTPS/TLS encryption
- Add server-side validation
- Implement proper authentication (OAuth, JWT)
- Encrypt sensitive data (medical info, IDs)
- Add HIPAA/GDPR compliance
- Implement audit logging
- Use secure file upload (S3, Azure Blob)
- Add rate limiting & DDoS protection

## Troubleshooting

### Forms not showing after login?
- Check browser console for JavaScript errors (F12)
- Clear localStorage and refresh

### Data not saving?
- Verify localStorage is enabled in browser
- Check browser storage quota
- Clear cache and try again

### File upload not working?
- Ensure file size < 20MB
- Check browser file upload permissions
- Try drag & drop instead of click

### Mobile layout issues?
- Ensure viewport meta tag is present
- Test in responsive design mode (F12)
- Clear browser cache

## Development

To modify the application:

1. **Add new form fields:**
   - Edit relevant module file (e.g., `donorModule.js`)
   - Update `renderForm()` and `handleSubmit()`
   - Add to `Storage` methods in `storage.js`

2. **Change color scheme:**
   - Edit CSS variables in `styles.css` (lines 8-19)
   - Update primary/secondary colors

3. **Add new role:**
   - Create new module file: `js/modules/newRoleModule.js`
   - Add role card in `index.html`
   - Add case in `app.js` showDashboard()
   - Extend `Storage` class

## Contact & Support

For issues or questions, refer to:
- Form validation rules in each module
- CSS documentation in `styles.css`
- Storage structure in `storage.js`

---

**Version:** 1.0.0  
**Last Updated:** June 4, 2026  
**License:** MIT
=======
# Thallesaviour
>>>>>>> 49a109bbff04c4e1d2e6cbbeff440531d9bdc11c
