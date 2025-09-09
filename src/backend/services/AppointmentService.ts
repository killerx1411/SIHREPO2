import { Appointment, createAppointment, findAppointmentsByPatientId, updateAppointmentStatus, AppointmentStatus, AppointmentType } from '../models/Appointment';
import { findDoctorById } from '../models/User';
export interface AppointmentSlot {
  doctorId: string;
  startTime: Date;
  endTime: Date;
  available: boolean;
}
export const getAvailableSlots = (doctorId: string, date: Date): AppointmentSlot[] => {
  const doctor = findDoctorById(doctorId);
  if (!doctor) return [];
  // Get day of week (0-6, where 0 is Sunday)
  const dayOfWeek = date.getDay();
  // Find doctor's availability for this day
  const availability = doctor.availability.find(a => a.dayOfWeek === dayOfWeek);
  if (!availability) return []; // Doctor not available on this day
  // Parse start and end times
  const [startHour, startMinute] = availability.startTime.split(':').map(Number);
  const [endHour, endMinute] = availability.endTime.split(':').map(Number);
  const startDate = new Date(date);
  startDate.setHours(startHour, startMinute, 0, 0);
  const endDate = new Date(date);
  endDate.setHours(endHour, endMinute, 0, 0);
  // Generate 30-minute slots
  const slots: AppointmentSlot[] = [];
  const slotDuration = 30 * 60 * 1000; // 30 minutes in milliseconds
  let currentSlotStart = new Date(startDate);
  while (currentSlotStart < endDate) {
    const slotEnd = new Date(currentSlotStart.getTime() + slotDuration);
    // Check if this slot overlaps with any existing appointments
    const existingAppointments = findAppointmentsByDoctorId(doctorId);
    const isSlotAvailable = !existingAppointments.some(appointment => {
      return appointment.status !== 'cancelled' && appointment.status !== 'no-show' && appointment.scheduledDateTime < slotEnd && appointment.endDateTime > currentSlotStart;
    });
    slots.push({
      doctorId,
      startTime: new Date(currentSlotStart),
      endTime: new Date(slotEnd),
      available: isSlotAvailable
    });
    // Move to next slot
    currentSlotStart = slotEnd;
  }
  return slots;
};
export const bookAppointment = (patientId: string, doctorId: string, scheduledDateTime: Date, type: AppointmentType, reason?: string, symptomCheckId?: string): Appointment | null => {
  // Validate doctor exists
  const doctor = findDoctorById(doctorId);
  if (!doctor) return null;
  // Calculate end time (30 minutes after start)
  const endDateTime = new Date(scheduledDateTime.getTime() + 30 * 60 * 1000);
  // Check if slot is available
  const daySlots = getAvailableSlots(doctorId, scheduledDateTime);
  const requestedSlot = daySlots.find(slot => slot.startTime.getTime() === scheduledDateTime.getTime());
  if (!requestedSlot || !requestedSlot.available) {
    return null; // Slot not available
  }
  // Create appointment
  const appointment = createAppointment({
    patientId,
    doctorId,
    scheduledDateTime,
    endDateTime,
    type,
    status: 'scheduled',
    reason,
    symptomCheckId
  });
  return appointment;
};
export const getPatientAppointments = (patientId: string): Appointment[] => {
  return findAppointmentsByPatientId(patientId);
};
export const cancelAppointment = (appointmentId: string): Appointment | null => {
  const updatedAppointment = updateAppointmentStatus(appointmentId, 'cancelled');
  return updatedAppointment || null;
};
// Helper function for the AppointmentService
const findAppointmentsByDoctorId = (doctorId: string): Appointment[] => {
  // This would typically be imported from the Appointment model
  // but for simplicity, we're defining it here
  return []; // In a real implementation, this would return appointments
};