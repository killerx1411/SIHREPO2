import { v4 as uuidv4 } from 'uuid';
export interface Symptom {
  name: string;
  severity: 'mild' | 'moderate' | 'severe';
  duration: string; // e.g., "2 days", "1 week"
}
export interface SymptomCheck {
  id: string;
  patientId: string;
  symptoms: Symptom[];
  aiResponse: {
    possibleConditions: string[];
    recommendedAction: 'self-care' | 'consult-doctor' | 'emergency';
    advice: string;
  };
  userFeedback?: {
    helpful: boolean;
    comments?: string;
  };
  createdAt: Date;
  appointmentCreated?: boolean;
  appointmentId?: string;
}
// Mock database
export const symptomChecks: SymptomCheck[] = [];
// Mock functions for symptom check operations
export const createSymptomCheck = (checkData: Omit<SymptomCheck, 'id' | 'createdAt'>): SymptomCheck => {
  const newCheck: SymptomCheck = {
    id: uuidv4(),
    ...checkData,
    createdAt: new Date()
  };
  symptomChecks.push(newCheck);
  return newCheck;
};
export const findSymptomCheckById = (id: string): SymptomCheck | undefined => {
  return symptomChecks.find(check => check.id === id);
};
export const findSymptomChecksByPatientId = (patientId: string): SymptomCheck[] => {
  return symptomChecks.filter(check => check.patientId === patientId);
};
export const updateSymptomCheckWithAppointment = (id: string, appointmentId: string): SymptomCheck | undefined => {
  const checkIndex = symptomChecks.findIndex(check => check.id === id);
  if (checkIndex === -1) return undefined;
  symptomChecks[checkIndex].appointmentCreated = true;
  symptomChecks[checkIndex].appointmentId = appointmentId;
  return symptomChecks[checkIndex];
};
// Initialize with some mock data
const initializeMockData = () => {
  // Sample symptom checks will be created as needed through the API
};
// Initialize mock data
initializeMockData();