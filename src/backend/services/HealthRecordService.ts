import { HealthRecord, RecordType, createHealthRecord, findHealthRecordsByPatientId, deleteHealthRecord } from '../models/HealthRecord';
import { Prescription, findPrescriptionsByPatientId } from '../models/Prescription';
export const addHealthRecord = (patientId: string, type: RecordType, title: string, date: Date, description?: string, fileUrl?: string, issuedBy?: string, prescriptionId?: string): HealthRecord => {
  return createHealthRecord({
    patientId,
    type,
    title,
    date,
    description,
    fileUrl,
    issuedBy,
    prescriptionId
  });
};
export const getPatientHealthRecords = (patientId: string): HealthRecord[] => {
  return findHealthRecordsByPatientId(patientId);
};
export const removeHealthRecord = (recordId: string): boolean => {
  return deleteHealthRecord(recordId);
};
export const syncPrescriptionsToHealthRecords = (patientId: string): number => {
  // Get all patient prescriptions
  const prescriptions = findPrescriptionsByPatientId(patientId);
  // Get existing health records
  const existingRecords = findHealthRecordsByPatientId(patientId);
  let syncCount = 0;
  // Add prescriptions that aren't already in health records
  for (const prescription of prescriptions) {
    const alreadyExists = existingRecords.some(record => record.type === 'prescription' && record.prescriptionId === prescription.id);
    if (!alreadyExists) {
      createHealthRecord({
        patientId,
        type: 'prescription',
        title: `Prescription from Dr. ${getDoctorName(prescription.doctorId)}`,
        date: prescription.date,
        description: `Diagnosis: ${prescription.diagnosis}`,
        issuedBy: getDoctorName(prescription.doctorId),
        prescriptionId: prescription.id
      });
      syncCount++;
    }
  }
  return syncCount;
};
// Helper function to get doctor name
const getDoctorName = (doctorId: string): string => {
  // In a real app, this would lookup the doctor name
  return 'Doctor';
};