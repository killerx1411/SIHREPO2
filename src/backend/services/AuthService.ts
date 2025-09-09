import { User, findUserByUsername, createPatient } from '../models/User';
import { v4 as uuidv4 } from 'uuid';
// Mock tokens storage (In a real app, this would use Redis or a similar solution)
interface TokenData {
  userId: string;
  token: string;
  expires: Date;
}
const tokens: TokenData[] = [];
export const login = async (username: string, password: string): Promise<{
  token: string;
  user: User;
} | null> => {
  // Find user
  const user = findUserByUsername(username);
  // Check if user exists and password matches
  if (!user || user.password !== password) {
    return null;
  }
  // Generate token (In a real app, use JWT)
  const token = uuidv4();
  const expires = new Date();
  expires.setDate(expires.getDate() + 7); // Token expires in 7 days
  // Store token
  tokens.push({
    userId: user.id,
    token,
    expires
  });
  // Return token and user (without password)
  const {
    password: _,
    ...userWithoutPassword
  } = user;
  return {
    token,
    user: userWithoutPassword as User
  };
};
export const register = async (userData: {
  username: string;
  password: string;
  email: string;
  phone: string;
  name: string;
  dateOfBirth: Date;
  gender: 'male' | 'female' | 'other';
  bloodGroup?: string;
}): Promise<{
  token: string;
  user: User;
} | null> => {
  // Check if username already exists
  const existingUser = findUserByUsername(userData.username);
  if (existingUser) {
    return null;
  }
  // Create new patient
  const newPatient = createPatient({
    username: userData.username,
    password: userData.password,
    email: userData.email,
    phone: userData.phone,
    role: 'patient',
    name: userData.name,
    dateOfBirth: userData.dateOfBirth,
    gender: userData.gender,
    bloodGroup: userData.bloodGroup
  });
  // Generate token
  const token = uuidv4();
  const expires = new Date();
  expires.setDate(expires.getDate() + 7); // Token expires in 7 days
  // Store token
  tokens.push({
    userId: newPatient.id,
    token,
    expires
  });
  // Return token and user (without password)
  const {
    password: _,
    ...userWithoutPassword
  } = newPatient;
  return {
    token,
    user: userWithoutPassword as User
  };
};
export const validateToken = (token: string): string | null => {
  const tokenData = tokens.find(t => t.token === token);
  if (!tokenData) {
    return null;
  }
  // Check if token is expired
  if (tokenData.expires < new Date()) {
    // Remove expired token
    const index = tokens.findIndex(t => t.token === token);
    tokens.splice(index, 1);
    return null;
  }
  return tokenData.userId;
};
export const logout = (token: string): boolean => {
  const index = tokens.findIndex(t => t.token === token);
  if (index === -1) {
    return false;
  }
  tokens.splice(index, 1);
  return true;
};