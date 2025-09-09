import { analyzeSymptoms, getSymptomCheckById, linkAppointmentToSymptomCheck } from '../services/SymptomCheckerService';
import { Symptom } from '../models/SymptomCheck';
export const handleAnalyzeSymptoms = async (req: any, res: any) => {
  const {
    symptoms
  } = req.body;
  const patientId = req.user.id;
  if (!symptoms || !Array.isArray(symptoms) || symptoms.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Valid symptoms array is required'
    });
  }
  try {
    const symptomCheck = await analyzeSymptoms(patientId, symptoms as Symptom[]);
    return res.status(200).json({
      success: true,
      data: symptomCheck
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'An error occurred while analyzing symptoms'
    });
  }
};
export const handleGetSymptomCheck = (req: any, res: any) => {
  const {
    checkId
  } = req.params;
  const patientId = req.user.id;
  if (!checkId) {
    return res.status(400).json({
      success: false,
      message: 'Symptom check ID is required'
    });
  }
  try {
    const symptomCheck = getSymptomCheckById(checkId);
    if (!symptomCheck) {
      return res.status(404).json({
        success: false,
        message: 'Symptom check not found'
      });
    }
    // Verify that the symptom check belongs to this patient
    if (symptomCheck.patientId !== patientId) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to view this symptom check'
      });
    }
    return res.status(200).json({
      success: true,
      data: symptomCheck
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'An error occurred while fetching the symptom check'
    });
  }
};
export const handleLinkAppointment = (req: any, res: any) => {
  const {
    checkId,
    appointmentId
  } = req.body;
  const patientId = req.user.id;
  if (!checkId || !appointmentId) {
    return res.status(400).json({
      success: false,
      message: 'Symptom check ID and appointment ID are required'
    });
  }
  try {
    // In a real app, verify that both the symptom check and appointment belong to this patient
    const success = linkAppointmentToSymptomCheck(checkId, appointmentId);
    if (!success) {
      return res.status(404).json({
        success: false,
        message: 'Symptom check not found'
      });
    }
    return res.status(200).json({
      success: true,
      message: 'Appointment linked to symptom check successfully'
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'An error occurred while linking the appointment'
    });
  }
};