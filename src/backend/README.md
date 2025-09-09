# HealthConnect Backend API
This is the backend API for the HealthConnect telemedicine platform, focusing on the patient user flow.
## Features
### Patient Main Features:
- Consult Doctor (general physician, appointment booking, video call, prescription issued)
- Check Symptoms (AI symptom checker chatbot)
- Health Records (store offline and online records: prescriptions, medical history, uploaded reports)
- Find Medicines (search medicine, upload prescription, check pharmacy stock, select pharmacy, payment at pharmacy)
### Supported Flows:
1. Symptom Check to Doctor Consultation
2. Direct Doctor Consultation
3. Symptom Checker to Consultation Booking
4. Health Records Management
5. Find Medicines
## Getting Started
### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
### Installation
1. Install dependencies:
   ```
   npm install
   ```
2. Start the development server:
   ```
   npm run dev
   ```
## API Documentation
### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout
### Appointments
- `GET /api/doctors/:doctorId/available-slots` - Get available appointment slots for a doctor
- `POST /api/appointments` - Book a new appointment
- `GET /api/appointments` - Get patient's appointments
- `POST /api/appointments/:appointmentId/cancel` - Cancel an appointment
- `GET /api/appointments/:appointmentId/join` - Join video call for an appointment
### Symptom Checker
- `POST /api/symptom-check` - Analyze patient symptoms
- `GET /api/symptom-check/:checkId` - Get details of a symptom check
- `POST /api/symptom-check/link-appointment` - Link appointment to symptom check
### Medicines
- `GET /api/medicines/search` - Search for medicines
- `GET /api/medicines/:medicineId/pharmacies` - Find pharmacies with a specific medicine
- `GET /api/prescriptions/:prescriptionId/pharmacies` - Find pharmacies for a prescription
### Orders
- `POST /api/orders` - Create a new medicine order
- `GET /api/orders` - Get patient's orders
- `POST /api/orders/:orderId/confirm` - Confirm an order
- `POST /api/orders/:orderId/cancel` - Cancel an order
- `POST /api/orders/payment` - Process payment for an order
### Health Records
- `POST /api/health-records` - Add a new health record
- `GET /api/health-records` - Get patient's health records
- `DELETE /api/health-records/:recordId` - Remove a health record
- `POST /api/health-records/sync-prescriptions` - Sync prescriptions to health records
- `POST /api/health-records/upload` - Upload a file for health records
## Implementation Notes
This backend implementation uses in-memory data structures as mock databases. In a production environment, you would replace these with a proper database like PostgreSQL.
The video call integration is a placeholder that generates mock tokens. In a real application, you would integrate with a WebRTC service provider like Twilio, Agora, or similar.
Similarly, the payment processing is mocked. In production, you would integrate with a payment gateway.
The AI symptom checker is also a simplified mock implementation. In a real application, this would integrate with a more sophisticated medical AI service.