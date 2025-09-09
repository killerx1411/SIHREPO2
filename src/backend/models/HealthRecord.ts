import { v4 as uuidv4 } from 'uuid';
export type RecordType = 'prescription' | 'lab-report' | 'imaging' | 'vaccination' | 'hospital-visit' | 'surgery' | 'other';
export interface HealthRecord {
  id: string;
  patientId: string;
  type: RecordType;
  title: string;
  date: Date;
  description?: string;
  fileUrl?: string; // URL to the stored file
  issuedBy?: string; // Name of doctor or hospital
  prescriptionId?: string; // If the record is linked to a prescription
  createdAt: Date;
  updatedAt: Date;
}
// Mock database
export const healthRecords: HealthRecord[] = [];
// Mock functions for health record operations
export const createHealthRecord = (recordData: Omit<HealthRecord, 'id' | 'createdAt' | 'updatedAt'>): HealthRecord => {
  const newRecord: HealthRecord = {
    id: uuidv4(),
    ...recordData,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  healthRecords.push(newRecord);
  return newRecord;
};
export const findHealthRecordById = (id: string): HealthRecord | undefined => {
  return healthRecords.find(record => record.id === id);
};
export const findHealthRecordsByPatientId = (patientId: string): HealthRecord[] => {
  return healthRecords.filter(record => record.patientId === patientId);
};
export const deleteHealthRecord = (id: string): boolean => {
  const recordIndex = healthRecords.findIndex(record => record.id === id);
  if (recordIndex === -1) return false;
  healthRecords.splice(recordIndex, 1);
  return true;
};
// Initialize with some mock data
const initializeMockData = () => {
  // Sample health records will be created as needed through the API
};
// Initialize mock data
initializeMockData();