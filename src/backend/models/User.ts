import { v4 as uuidv4 } from 'uuid';
export type UserRole = 'patient' | 'doctor' | 'pharmacy' | 'healthDept';
export interface User {
  id: string;
  username: string;
  password: string; // In a real app, this would be hashed
  email: string;
  phone: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}
export interface Patient extends User {
  role: 'patient';
  name: string;
  dateOfBirth: Date;
  gender: 'male' | 'female' | 'other';
  bloodGroup?: string;
  allergies?: string[];
  chronicConditions?: string[];
  emergencyContact?: {
    name: string;
    phone: string;
    relationship: string;
  };
  address?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
}
export interface Doctor extends User {
  role: 'doctor';
  name: string;
  specialization: string;
  licenseNumber: string;
  experience: number;
  availability: {
    dayOfWeek: number; // 0-6, where 0 is Sunday
    startTime: string; // HH:MM format
    endTime: string; // HH:MM format
  }[];
  consultationFee: number;
  rating?: number;
  education?: string[];
  languages?: string[];
  profilePicture?: string;
}
export interface Pharmacy extends User {
  role: 'pharmacy';
  name: string;
  licenseNumber: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  operatingHours: {
    dayOfWeek: number; // 0-6, where 0 is Sunday
    openTime: string; // HH:MM format
    closeTime: string; // HH:MM format
  }[];
  contactPerson: string;
  location: {
    latitude: number;
    longitude: number;
  };
}
// Mock database - would be replaced with actual DB in production
export const users: User[] = [];
export const patients: Patient[] = [];
export const doctors: Doctor[] = [];
export const pharmacies: Pharmacy[] = [];
// Mock functions for user operations
export const createUser = (userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): User => {
  const newUser: User = {
    id: uuidv4(),
    ...userData,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  users.push(newUser);
  return newUser;
};
export const createPatient = (patientData: Omit<Patient, 'id' | 'createdAt' | 'updatedAt'>): Patient => {
  const newPatient: Patient = {
    id: uuidv4(),
    ...patientData,
    role: 'patient',
    createdAt: new Date(),
    updatedAt: new Date()
  };
  patients.push(newPatient);
  users.push(newPatient);
  return newPatient;
};
export const findUserByUsername = (username: string): User | undefined => {
  return users.find(user => user.username === username);
};
export const findUserById = (id: string): User | undefined => {
  return users.find(user => user.id === id);
};
export const findPatientById = (id: string): Patient | undefined => {
  return patients.find(patient => patient.id === id);
};
export const findDoctorById = (id: string): Doctor | undefined => {
  return doctors.find(doctor => doctor.id === id);
};
// Initialize with some mock data
const initializeMockData = () => {
  // Create some doctors
  const doctor1: Doctor = {
    id: uuidv4(),
    username: 'dr.kumar',
    password: 'password123',
    email: 'dr.kumar@example.com',
    phone: '+919876543210',
    role: 'doctor',
    name: 'Dr. Rajesh Kumar',
    specialization: 'General Physician',
    licenseNumber: 'MCI12345',
    experience: 10,
    availability: [{
      dayOfWeek: 1,
      startTime: '09:00',
      endTime: '17:00'
    }, {
      dayOfWeek: 2,
      startTime: '09:00',
      endTime: '17:00'
    }, {
      dayOfWeek: 3,
      startTime: '09:00',
      endTime: '17:00'
    }, {
      dayOfWeek: 4,
      startTime: '09:00',
      endTime: '17:00'
    }, {
      dayOfWeek: 5,
      startTime: '09:00',
      endTime: '17:00'
    }],
    consultationFee: 500,
    rating: 4.8,
    education: ['MBBS - AIIMS Delhi', 'MD - PGI Chandigarh'],
    languages: ['English', 'Hindi', 'Punjabi'],
    profilePicture: 'https://randomuser.me/api/portraits/men/75.jpg',
    createdAt: new Date(),
    updatedAt: new Date()
  };
  const doctor2: Doctor = {
    id: uuidv4(),
    username: 'dr.sharma',
    password: 'password123',
    email: 'dr.sharma@example.com',
    phone: '+919876543211',
    role: 'doctor',
    name: 'Dr. Priya Sharma',
    specialization: 'Cardiologist',
    licenseNumber: 'MCI23456',
    experience: 8,
    availability: [{
      dayOfWeek: 1,
      startTime: '10:00',
      endTime: '18:00'
    }, {
      dayOfWeek: 3,
      startTime: '10:00',
      endTime: '18:00'
    }, {
      dayOfWeek: 5,
      startTime: '10:00',
      endTime: '18:00'
    }],
    consultationFee: 800,
    rating: 4.9,
    education: ['MBBS - GMC Patiala', 'MD - PGIMER'],
    languages: ['English', 'Hindi'],
    profilePicture: 'https://randomuser.me/api/portraits/women/75.jpg',
    createdAt: new Date(),
    updatedAt: new Date()
  };
  doctors.push(doctor1, doctor2);
  users.push(doctor1, doctor2);
  // Create some pharmacies
  const pharmacy1: Pharmacy = {
    id: uuidv4(),
    username: 'citymedical',
    password: 'password123',
    email: 'citymedical@example.com',
    phone: '+919876543212',
    role: 'pharmacy',
    name: 'City Medical Store',
    licenseNumber: 'PH12345',
    address: {
      street: '123 Main Street',
      city: 'Sangrur',
      state: 'Punjab',
      zipCode: '148001',
      country: 'India'
    },
    operatingHours: [{
      dayOfWeek: 0,
      openTime: '09:00',
      closeTime: '21:00'
    }, {
      dayOfWeek: 1,
      openTime: '09:00',
      closeTime: '21:00'
    }, {
      dayOfWeek: 2,
      openTime: '09:00',
      closeTime: '21:00'
    }, {
      dayOfWeek: 3,
      openTime: '09:00',
      closeTime: '21:00'
    }, {
      dayOfWeek: 4,
      openTime: '09:00',
      closeTime: '21:00'
    }, {
      dayOfWeek: 5,
      openTime: '09:00',
      closeTime: '21:00'
    }, {
      dayOfWeek: 6,
      openTime: '09:00',
      closeTime: '21:00'
    }],
    contactPerson: 'Harpreet Singh',
    location: {
      latitude: 30.2457,
      longitude: 75.8421
    },
    createdAt: new Date(),
    updatedAt: new Date()
  };
  pharmacies.push(pharmacy1);
  users.push(pharmacy1);
  // Create a patient
  const patient1: Patient = {
    id: uuidv4(),
    username: 'rajinder',
    password: 'password123',
    email: 'rajinder@example.com',
    phone: '+919876543213',
    role: 'patient',
    name: 'Rajinder Singh',
    dateOfBirth: new Date(1978, 4, 15),
    // May 15, 1978
    gender: 'male',
    bloodGroup: 'B+',
    allergies: ['Penicillin'],
    chronicConditions: ['Hypertension', 'Type 2 Diabetes'],
    emergencyContact: {
      name: 'Manpreet Singh',
      phone: '+919876543214',
      relationship: 'Son'
    },
    address: {
      street: '456 Village Road',
      city: 'Sangrur',
      state: 'Punjab',
      zipCode: '148001',
      country: 'India'
    },
    createdAt: new Date(),
    updatedAt: new Date()
  };
  patients.push(patient1);
  users.push(patient1);
};
// Initialize mock data
initializeMockData();