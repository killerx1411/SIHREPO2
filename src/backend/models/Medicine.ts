import { v4 as uuidv4 } from 'uuid';
export interface Medicine {
  id: string;
  name: string;
  genericName: string;
  category: string;
  manufacturer: string;
  description?: string;
  dosageForm: string; // tablet, capsule, syrup, etc.
  strength: string; // e.g., 500mg, 10ml, etc.
  prescriptionRequired: boolean;
  createdAt: Date;
  updatedAt: Date;
}
export interface PharmacyInventory {
  id: string;
  pharmacyId: string;
  medicineId: string;
  stock: number;
  price: number;
  expiryDate?: Date;
  batch?: string;
  createdAt: Date;
  updatedAt: Date;
}
// Mock database
export const medicines: Medicine[] = [];
export const pharmacyInventory: PharmacyInventory[] = [];
// Mock functions for medicine operations
export const createMedicine = (medicineData: Omit<Medicine, 'id' | 'createdAt' | 'updatedAt'>): Medicine => {
  const newMedicine: Medicine = {
    id: uuidv4(),
    ...medicineData,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  medicines.push(newMedicine);
  return newMedicine;
};
export const findMedicineById = (id: string): Medicine | undefined => {
  return medicines.find(medicine => medicine.id === id);
};
export const findMedicineByName = (name: string): Medicine[] => {
  return medicines.filter(medicine => medicine.name.toLowerCase().includes(name.toLowerCase()) || medicine.genericName.toLowerCase().includes(name.toLowerCase()));
};
export const addMedicineToPharmacy = (pharmacyId: string, medicineId: string, stock: number, price: number, expiryDate?: Date, batch?: string): PharmacyInventory => {
  const newInventory: PharmacyInventory = {
    id: uuidv4(),
    pharmacyId,
    medicineId,
    stock,
    price,
    expiryDate,
    batch,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  pharmacyInventory.push(newInventory);
  return newInventory;
};
export const findMedicinesByPharmacy = (pharmacyId: string): PharmacyInventory[] => {
  return pharmacyInventory.filter(item => item.pharmacyId === pharmacyId);
};
export const findPharmaciesByMedicine = (medicineId: string): PharmacyInventory[] => {
  return pharmacyInventory.filter(item => item.medicineId === medicineId && item.stock > 0);
};
export const updateMedicineStock = (pharmacyId: string, medicineId: string, quantity: number): PharmacyInventory | undefined => {
  const inventoryIndex = pharmacyInventory.findIndex(item => item.pharmacyId === pharmacyId && item.medicineId === medicineId);
  if (inventoryIndex === -1) return undefined;
  pharmacyInventory[inventoryIndex].stock += quantity;
  pharmacyInventory[inventoryIndex].updatedAt = new Date();
  return pharmacyInventory[inventoryIndex];
};
// Initialize with some mock data
const initializeMockData = () => {
  // Create some medicines
  const medicine1: Medicine = {
    id: uuidv4(),
    name: 'Metformin 500mg',
    genericName: 'Metformin',
    category: 'Diabetes',
    manufacturer: 'Sun Pharmaceuticals',
    description: 'Oral medication used to treat type 2 diabetes',
    dosageForm: 'tablet',
    strength: '500mg',
    prescriptionRequired: true,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  const medicine2: Medicine = {
    id: uuidv4(),
    name: 'Amlodipine 5mg',
    genericName: 'Amlodipine',
    category: 'Blood Pressure',
    manufacturer: 'Cipla',
    description: 'Calcium channel blocker used to treat high blood pressure',
    dosageForm: 'tablet',
    strength: '5mg',
    prescriptionRequired: true,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  const medicine3: Medicine = {
    id: uuidv4(),
    name: 'Paracetamol 500mg',
    genericName: 'Paracetamol',
    category: 'Pain Relief',
    manufacturer: 'GSK',
    description: 'Used to treat pain and fever',
    dosageForm: 'tablet',
    strength: '500mg',
    prescriptionRequired: false,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  const medicine4: Medicine = {
    id: uuidv4(),
    name: 'Insulin Glargine',
    genericName: 'Insulin Glargine',
    category: 'Diabetes',
    manufacturer: 'Biocon',
    description: 'Long-acting insulin used to treat diabetes',
    dosageForm: 'injection',
    strength: '100IU/ml',
    prescriptionRequired: true,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  medicines.push(medicine1, medicine2, medicine3, medicine4);
  // Add medicines to pharmacy inventory
  // Assuming we have a pharmacy with ID from the User model
  const pharmacyId = 'pharm-1'; // This should be a valid pharmacy ID
  addMedicineToPharmacy(pharmacyId, medicine1.id, 50, 150, new Date(2025, 5, 15), 'BT12345');
  addMedicineToPharmacy(pharmacyId, medicine2.id, 30, 200, new Date(2025, 8, 20), 'BT23456');
  addMedicineToPharmacy(pharmacyId, medicine3.id, 100, 50, new Date(2025, 3, 10), 'BT34567');
  addMedicineToPharmacy(pharmacyId, medicine4.id, 20, 500, new Date(2024, 11, 30), 'BT45678');
};
// Initialize mock data
initializeMockData();