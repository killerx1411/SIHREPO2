import { SymptomCheck, Symptom, createSymptomCheck, updateSymptomCheckWithAppointment } from '../models/SymptomCheck';
// Mock AI symptom checker service
export const analyzeSymptoms = async (patientId: string, symptoms: Symptom[]): Promise<SymptomCheck> => {
  // In a real app, this would call an external AI service
  // For now, we'll use a simple rule-based approach
  // Count severe symptoms
  const severeSymptomsCount = symptoms.filter(s => s.severity === 'severe').length;
  const moderateSymptomsCount = symptoms.filter(s => s.severity === 'moderate').length;
  // Check for fever
  const hasFever = symptoms.some(s => s.name.toLowerCase().includes('fever') || s.name.toLowerCase().includes('temperature'));
  // Check for breathing issues
  const hasBreathingIssues = symptoms.some(s => s.name.toLowerCase().includes('breath') || s.name.toLowerCase().includes('respiration'));
  // Check for chest pain
  const hasChestPain = symptoms.some(s => s.name.toLowerCase().includes('chest pain') || s.name.toLowerCase().includes('chest discomfort'));
  // Determine recommended action
  let recommendedAction: 'self-care' | 'consult-doctor' | 'emergency';
  let possibleConditions: string[] = [];
  let advice: string = '';
  if (severeSymptomsCount >= 2 || hasChestPain || hasBreathingIssues && hasFever) {
    recommendedAction = 'emergency';
    possibleConditions = ['Requires immediate medical attention'];
    advice = 'Your symptoms suggest a potentially serious condition. Please seek emergency medical care immediately.';
  } else if (severeSymptomsCount === 1 || moderateSymptomsCount >= 2 || hasFever) {
    recommendedAction = 'consult-doctor';
    if (hasFever) {
      possibleConditions.push('Possible infection');
      advice = 'Your symptoms suggest you may have an infection. Please consult with a doctor soon.';
    } else {
      possibleConditions.push('Condition requiring medical attention');
      advice = "Based on your symptoms, it's recommended that you consult with a healthcare professional.";
    }
  } else {
    recommendedAction = 'self-care';
    possibleConditions = ['Minor condition'];
    advice = 'Your symptoms suggest a minor condition. Rest, stay hydrated, and monitor your symptoms. If they worsen, please consult a doctor.';
  }
  // Create symptom check record
  const symptomCheck = createSymptomCheck({
    patientId,
    symptoms,
    aiResponse: {
      possibleConditions,
      recommendedAction,
      advice
    }
  });
  return symptomCheck;
};
export const getSymptomCheckById = (checkId: string): SymptomCheck | null => {
  const check = findSymptomCheckById(checkId);
  return check || null;
};
export const linkAppointmentToSymptomCheck = (checkId: string, appointmentId: string): boolean => {
  const updated = updateSymptomCheckWithAppointment(checkId, appointmentId);
  return !!updated;
};
// Helper function for the SymptomCheckerService
const findSymptomCheckById = (id: string): SymptomCheck | undefined => {
  // This would typically be imported from the SymptomCheck model
  // but for simplicity, we're defining it here
  return undefined; // In a real implementation, this would return the symptom check
};