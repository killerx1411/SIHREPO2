import { addHealthRecord, getPatientHealthRecords, removeHealthRecord, syncPrescriptionsToHealthRecords } from '../services/HealthRecordService';
import { RecordType } from '../models/HealthRecord';
export const handleAddHealthRecord = (req: any, res: any) => {
  const {
    type,
    title,
    date,
    description,
    fileUrl,
    issuedBy,
    prescriptionId
  } = req.body;
  const patientId = req.user.id;
  if (!type || !title || !date) {
    return res.status(400).json({
      success: false,
      message: 'Type, title, and date are required'
    });
  }
  try {
    const record = addHealthRecord(patientId, type as RecordType, title, new Date(date), description, fileUrl, issuedBy, prescriptionId);
    return res.status(201).json({
      success: true,
      data: record
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'An error occurred while adding the health record'
    });
  }
};
export const handleGetHealthRecords = (req: any, res: any) => {
  const patientId = req.user.id;
  try {
    const records = getPatientHealthRecords(patientId);
    return res.status(200).json({
      success: true,
      data: records
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'An error occurred while fetching health records'
    });
  }
};
export const handleRemoveHealthRecord = (req: any, res: any) => {
  const {
    recordId
  } = req.params;
  const patientId = req.user.id;
  if (!recordId) {
    return res.status(400).json({
      success: false,
      message: 'Record ID is required'
    });
  }
  try {
    // In a real app, verify that the record belongs to this patient
    const success = removeHealthRecord(recordId);
    if (!success) {
      return res.status(404).json({
        success: false,
        message: 'Record not found'
      });
    }
    return res.status(200).json({
      success: true,
      message: 'Health record removed successfully'
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'An error occurred while removing the health record'
    });
  }
};
export const handleSyncPrescriptions = (req: any, res: any) => {
  const patientId = req.user.id;
  try {
    const syncCount = syncPrescriptionsToHealthRecords(patientId);
    return res.status(200).json({
      success: true,
      data: {
        syncedRecords: syncCount
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'An error occurred while syncing prescriptions'
    });
  }
};
export const handleUploadFile = (req: any, res: any) => {
  // In a real app, this would handle file uploads to cloud storage
  // For this mock version, we'll pretend the file was uploaded successfully
  try {
    // Mock file URL
    const fileUrl = `https://storage.example.com/health-records/${Date.now()}-${req.file?.originalname || 'document.pdf'}`;
    return res.status(200).json({
      success: true,
      data: {
        fileUrl
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'An error occurred while uploading the file'
    });
  }
};