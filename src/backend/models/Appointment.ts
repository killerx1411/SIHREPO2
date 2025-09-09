import { v4 as uuidv4 } from 'uuid';
export type AppointmentStatus = 'scheduled' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled' | 'no-show';
export type AppointmentType = 'video' | 'audio' | 'in-person';
export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  scheduledDateTime: Date;
  endDateTime: Date;
  type: AppointmentType;
  status: AppointmentStatus;
  reason?: string;
  notes?: string;
  followUp?: boolean;
  followUpDate?: Date;
  createdAt: Date;
  updatedAt: Date;
  symptomCheckId?: string; // Reference to the symptom check that led to this appointment
}
// Mock database
export const appointments: Appointment[] = [];
// Mock functions for appointment operations
export const createAppointment = (appointmentData: Omit<Appointment, 'id' | 'createdAt' | 'updatedAt'>): Appointment => {
  const newAppointment: Appointment = {
    id: uuidv4(),
    ...appointmentData,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  appointments.push(newAppointment);
  return newAppointment;
};
export const findAppointmentById = (id: string): Appointment | undefined => {
  return appointments.find(appointment => appointment.id === id);
};
export const findAppointmentsByPatientId = (patientId: string): Appointment[] => {
  return appointments.filter(appointment => appointment.patientId === patientId);
};
export const findAppointmentsByDoctorId = (doctorId: string): Appointment[] => {
  return appointments.filter(appointment => appointment.doctorId === doctorId);
};
export const updateAppointmentStatus = (id: string, status: AppointmentStatus): Appointment | undefined => {
  const appointmentIndex = appointments.findIndex(appointment => appointment.id === id);
  if (appointmentIndex === -1) return undefined;
  appointments[appointmentIndex].status = status;
  appointments[appointmentIndex].updatedAt = new Date();
  return appointments[appointmentIndex];
};
// Initialize with some mock data
const initializeMockData = () => {
  // Sample appointments will be created as needed through the API
};
// Initialize mock data
initializeMockData();