import { v4 as uuidv4 } from 'uuid';
export interface Medicine {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
}
export interface Prescription {
  id: string;
  patientId: string;
  doctorId: string;
  appointmentId?: string;
  date: Date;
  diagnosis: string;
  medicines: Medicine[];
  instructions?: string;
  followUp?: boolean;
  followUpDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}
// Mock database
export const prescriptions: Prescription[] = [];
// Mock functions for prescription operations
export const createPrescription = (prescriptionData: Omit<Prescription, 'id' | 'createdAt' | 'updatedAt'>): Prescription => {
  const newPrescription: Prescription = {
    id: uuidv4(),
    ...prescriptionData,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  prescriptions.push(newPrescription);
  return newPrescription;
};
export const findPrescriptionById = (id: string): Prescription | undefined => {
  return prescriptions.find(prescription => prescription.id === id);
};
export const findPrescriptionsByPatientId = (patientId: string): Prescription[] => {
  return prescriptions.filter(prescription => prescription.patientId === patientId);
};
export const findPrescriptionsByDoctorId = (doctorId: string): Prescription[] => {
  return prescriptions.filter(prescription => prescription.doctorId === doctorId);
};
// Initialize with some mock data
const initializeMockData = () => {
  // Sample prescriptions will be created as needed through the API
};
// Initialize mock data
initializeMockData();