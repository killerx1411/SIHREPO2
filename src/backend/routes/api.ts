const express = require('express');
import { authenticate, requireRole } from '../middleware/auth';
import * as AuthController from '../controllers/AuthController';
import * as AppointmentController from '../controllers/AppointmentController';
import * as SymptomCheckerController from '../controllers/SymptomCheckerController';
import * as MedicineController from '../controllers/MedicineController';
import * as OrderController from '../controllers/OrderController';
import * as HealthRecordController from '../controllers/HealthRecordController';
const router = express.Router();
// Auth routes
router.post('/auth/login', AuthController.handleLogin);
router.post('/auth/register', AuthController.handleRegister);
router.post('/auth/logout', AuthController.handleLogout);
// Protected routes
router.use(authenticate); // All routes below this will require authentication
// Appointment routes
router.get('/doctors/:doctorId/available-slots', AppointmentController.handleGetAvailableSlots);
router.post('/appointments', requireRole(['patient']), AppointmentController.handleBookAppointment);
router.get('/appointments', requireRole(['patient']), AppointmentController.handleGetPatientAppointments);
router.post('/appointments/:appointmentId/cancel', requireRole(['patient']), AppointmentController.handleCancelAppointment);
router.get('/appointments/:appointmentId/join', requireRole(['patient']), AppointmentController.handleJoinVideoCall);
// Symptom checker routes
router.post('/symptom-check', requireRole(['patient']), SymptomCheckerController.handleAnalyzeSymptoms);
router.get('/symptom-check/:checkId', requireRole(['patient']), SymptomCheckerController.handleGetSymptomCheck);
router.post('/symptom-check/link-appointment', requireRole(['patient']), SymptomCheckerController.handleLinkAppointment);
// Medicine routes
router.get('/medicines/search', MedicineController.handleSearchMedicines);
router.get('/medicines/:medicineId/pharmacies', MedicineController.handleFindPharmaciesWithMedicine);
router.get('/prescriptions/:prescriptionId/pharmacies', MedicineController.handleFindPharmaciesForPrescription);
// Order routes
router.post('/orders', requireRole(['patient']), OrderController.handleCreateOrder);
router.get('/orders', requireRole(['patient']), OrderController.handleGetPatientOrders);
router.post('/orders/:orderId/confirm', requireRole(['patient']), OrderController.handleConfirmOrder);
router.post('/orders/:orderId/cancel', requireRole(['patient']), OrderController.handleCancelOrder);
router.post('/orders/payment', requireRole(['patient']), OrderController.handleProcessPayment);
// Health record routes
router.post('/health-records', requireRole(['patient']), HealthRecordController.handleAddHealthRecord);
router.get('/health-records', requireRole(['patient']), HealthRecordController.handleGetHealthRecords);
router.delete('/health-records/:recordId', requireRole(['patient']), HealthRecordController.handleRemoveHealthRecord);
router.post('/health-records/sync-prescriptions', requireRole(['patient']), HealthRecordController.handleSyncPrescriptions);
router.post('/health-records/upload', requireRole(['patient']), HealthRecordController.handleUploadFile);
export default router;