import { Medicine, PharmacyInventory, findMedicineByName, findPharmaciesByMedicine, findMedicinesByPharmacy, updateMedicineStock } from '../models/Medicine';
import { Prescription, findPrescriptionById } from '../models/Prescription';
import { pharmacies } from '../models/User';
export interface PharmacyWithMedicines {
  pharmacyId: string;
  pharmacyName: string;
  address: string;
  distance?: string;
  medicines: {
    medicineId: string;
    medicineName: string;
    stock: number;
    price: number;
  }[];
  totalPrice: number;
}
export const searchMedicines = (query: string): Medicine[] => {
  return findMedicineByName(query);
};
export const findPharmaciesWithMedicine = (medicineId: string): PharmacyWithMedicines[] => {
  const inventoryItems = findPharmaciesByMedicine(medicineId);
  const result: PharmacyWithMedicines[] = [];
  for (const item of inventoryItems) {
    const pharmacy = pharmacies.find(p => p.id === item.pharmacyId);
    const medicine = findMedicineById(item.medicineId);
    if (pharmacy && medicine) {
      // Check if pharmacy is already in result
      let pharmacyEntry = result.find(p => p.pharmacyId === pharmacy.id);
      if (!pharmacyEntry) {
        pharmacyEntry = {
          pharmacyId: pharmacy.id,
          pharmacyName: pharmacy.name,
          address: `${pharmacy.address.street}, ${pharmacy.address.city}`,
          distance: calculateDistance(pharmacy.location.latitude, pharmacy.location.longitude),
          medicines: [],
          totalPrice: 0
        };
        result.push(pharmacyEntry);
      }
      // Add medicine to pharmacy entry
      pharmacyEntry.medicines.push({
        medicineId: medicine.id,
        medicineName: medicine.name,
        stock: item.stock,
        price: item.price
      });
      // Update total price
      pharmacyEntry.totalPrice += item.price;
    }
  }
  // Sort by distance
  result.sort((a, b) => {
    if (!a.distance || !b.distance) return 0;
    return parseFloat(a.distance) - parseFloat(b.distance);
  });
  return result;
};
export const findPharmaciesForPrescription = (prescriptionId: string): PharmacyWithMedicines[] => {
  const prescription = findPrescriptionById(prescriptionId);
  if (!prescription) return [];
  // Get all pharmacies
  const result: PharmacyWithMedicines[] = [];
  for (const pharmacy of pharmacies) {
    const pharmacyInventory = findMedicinesByPharmacy(pharmacy.id);
    const pharmacyMedicines: {
      medicineId: string;
      medicineName: string;
      stock: number;
      price: number;
    }[] = [];
    let totalPrice = 0;
    let hasAllMedicines = true;
    // Check if pharmacy has all medicines in prescription
    for (const prescribedMed of prescription.medicines) {
      // Find medicine by name
      const medicine = findMedicineByName(prescribedMed.name)[0];
      if (!medicine) {
        hasAllMedicines = false;
        break;
      }
      // Check if pharmacy has this medicine in stock
      const inventoryItem = pharmacyInventory.find(item => item.medicineId === medicine.id && item.stock > 0);
      if (!inventoryItem) {
        hasAllMedicines = false;
        break;
      }
      // Add medicine to list
      pharmacyMedicines.push({
        medicineId: medicine.id,
        medicineName: medicine.name,
        stock: inventoryItem.stock,
        price: inventoryItem.price
      });
      totalPrice += inventoryItem.price;
    }
    if (hasAllMedicines) {
      result.push({
        pharmacyId: pharmacy.id,
        pharmacyName: pharmacy.name,
        address: `${pharmacy.address.street}, ${pharmacy.address.city}`,
        distance: calculateDistance(pharmacy.location.latitude, pharmacy.location.longitude),
        medicines: pharmacyMedicines,
        totalPrice
      });
    }
  }
  // Sort by distance
  result.sort((a, b) => {
    if (!a.distance || !b.distance) return 0;
    return parseFloat(a.distance) - parseFloat(b.distance);
  });
  return result;
};
// Helper function to calculate mock distance
const calculateDistance = (lat: number, lon: number): string => {
  // In a real app, this would calculate distance from user's location
  // For now, return a random distance between 0.5 and 10 km
  return (Math.random() * 9.5 + 0.5).toFixed(1);
};
// Helper function for the MedicineService
const findMedicineById = (id: string): Medicine | undefined => {
  // This would typically be imported from the Medicine model
  // but for simplicity, we're defining it here
  return undefined; // In a real implementation, this would return the medicine
};