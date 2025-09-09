import { searchMedicines, findPharmaciesWithMedicine, findPharmaciesForPrescription } from '../services/MedicineService';
export const handleSearchMedicines = (req: any, res: any) => {
  const {
    query
  } = req.query;
  if (!query) {
    return res.status(400).json({
      success: false,
      message: 'Search query is required'
    });
  }
  try {
    const medicines = searchMedicines(query);
    return res.status(200).json({
      success: true,
      data: medicines
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'An error occurred while searching for medicines'
    });
  }
};
export const handleFindPharmaciesWithMedicine = (req: any, res: any) => {
  const {
    medicineId
  } = req.params;
  if (!medicineId) {
    return res.status(400).json({
      success: false,
      message: 'Medicine ID is required'
    });
  }
  try {
    const pharmacies = findPharmaciesWithMedicine(medicineId);
    return res.status(200).json({
      success: true,
      data: pharmacies
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'An error occurred while finding pharmacies'
    });
  }
};
export const handleFindPharmaciesForPrescription = (req: any, res: any) => {
  const {
    prescriptionId
  } = req.params;
  if (!prescriptionId) {
    return res.status(400).json({
      success: false,
      message: 'Prescription ID is required'
    });
  }
  try {
    const pharmacies = findPharmaciesForPrescription(prescriptionId);
    return res.status(200).json({
      success: true,
      data: pharmacies
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'An error occurred while finding pharmacies for the prescription'
    });
  }
};