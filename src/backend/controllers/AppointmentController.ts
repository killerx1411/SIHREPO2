import { getAvailableSlots, bookAppointment, getPatientAppointments, cancelAppointment } from '../services/AppointmentService';
import { generateCallToken } from '../services/VideoCallService';
import { findDoctorById } from '../models/User';
export const handleGetAvailableSlots = (req: any, res: any) => {
  const {
    doctorId
  } = req.params;
  const {
    date
  } = req.query;
  if (!doctorId || !date) {
    return res.status(400).json({
      success: false,
      message: 'Doctor ID and date are required'
    });
  }
  try {
    const doctor = findDoctorById(doctorId);
    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }
    const dateObj = new Date(date);
    const slots = getAvailableSlots(doctorId, dateObj);
    return res.status(200).json({
      success: true,
      data: {
        doctor: {
          id: doctor.id,
          name: doctor.name,
          specialization: doctor.specialization
        },
        date: dateObj.toISOString().split('T')[0],
        slots
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'An error occurred while fetching available slots'
    });
  }
};
export const handleBookAppointment = (req: any, res: any) => {
  const {
    doctorId,
    scheduledDateTime,
    type,
    reason,
    symptomCheckId
  } = req.body;
  const patientId = req.user.id;
  if (!doctorId || !scheduledDateTime || !type) {
    return res.status(400).json({
      success: false,
      message: 'Doctor ID, scheduled date/time, and type are required'
    });
  }
  try {
    const appointment = bookAppointment(patientId, doctorId, new Date(scheduledDateTime), type, reason, symptomCheckId);
    if (!appointment) {
      return res.status(400).json({
        success: false,
        message: 'Unable to book appointment. The selected slot may no longer be available.'
      });
    }
    return res.status(201).json({
      success: true,
      data: appointment
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'An error occurred while booking the appointment'
    });
  }
};
export const handleGetPatientAppointments = (req: any, res: any) => {
  const patientId = req.user.id;
  try {
    const appointments = getPatientAppointments(patientId);
    // Enrich with doctor details
    const enrichedAppointments = appointments.map(appointment => {
      const doctor = findDoctorById(appointment.doctorId);
      return {
        ...appointment,
        doctor: doctor ? {
          name: doctor.name,
          specialization: doctor.specialization,
          profilePicture: doctor.profilePicture
        } : undefined
      };
    });
    return res.status(200).json({
      success: true,
      data: enrichedAppointments
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'An error occurred while fetching appointments'
    });
  }
};
export const handleCancelAppointment = (req: any, res: any) => {
  const {
    appointmentId
  } = req.params;
  const patientId = req.user.id;
  if (!appointmentId) {
    return res.status(400).json({
      success: false,
      message: 'Appointment ID is required'
    });
  }
  try {
    const appointment = cancelAppointment(appointmentId);
    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }
    // Verify that the appointment belongs to this patient
    if (appointment.patientId !== patientId) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to cancel this appointment'
      });
    }
    return res.status(200).json({
      success: true,
      data: appointment
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'An error occurred while cancelling the appointment'
    });
  }
};
export const handleJoinVideoCall = (req: any, res: any) => {
  const {
    appointmentId
  } = req.params;
  const patientId = req.user.id;
  if (!appointmentId) {
    return res.status(400).json({
      success: false,
      message: 'Appointment ID is required'
    });
  }
  try {
    // In a real app, verify that:
    // 1. The appointment exists
    // 2. The appointment belongs to this patient
    // 3. The appointment is scheduled for now (or within a certain window)
    // 4. The appointment type is video
    // Generate call token
    const callToken = generateCallToken(appointmentId);
    return res.status(200).json({
      success: true,
      data: callToken
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'An error occurred while generating video call token'
    });
  }
};