import { v4 as uuidv4 } from 'uuid';
export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'ready-for-pickup' | 'completed' | 'cancelled';
export interface OrderItem {
  medicineId: string;
  quantity: number;
  price: number;
}
export interface Order {
  id: string;
  patientId: string;
  pharmacyId: string;
  items: OrderItem[];
  totalAmount: number;
  prescriptionId?: string; // Optional: If order is based on a prescription
  status: OrderStatus;
  paymentMethod?: 'cash' | 'online' | 'insurance';
  paymentStatus: 'pending' | 'completed' | 'failed';
  paymentId?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}
// Mock database
export const orders: Order[] = [];
// Mock functions for order operations
export const createOrder = (orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Order => {
  const newOrder: Order = {
    id: uuidv4(),
    ...orderData,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  orders.push(newOrder);
  return newOrder;
};
export const findOrderById = (id: string): Order | undefined => {
  return orders.find(order => order.id === id);
};
export const findOrdersByPatientId = (patientId: string): Order[] => {
  return orders.filter(order => order.patientId === patientId);
};
export const findOrdersByPharmacyId = (pharmacyId: string): Order[] => {
  return orders.filter(order => order.pharmacyId === pharmacyId);
};
export const updateOrderStatus = (id: string, status: OrderStatus): Order | undefined => {
  const orderIndex = orders.findIndex(order => order.id === id);
  if (orderIndex === -1) return undefined;
  orders[orderIndex].status = status;
  orders[orderIndex].updatedAt = new Date();
  return orders[orderIndex];
};
export const updatePaymentStatus = (id: string, paymentStatus: 'pending' | 'completed' | 'failed', paymentId?: string): Order | undefined => {
  const orderIndex = orders.findIndex(order => order.id === id);
  if (orderIndex === -1) return undefined;
  orders[orderIndex].paymentStatus = paymentStatus;
  if (paymentId) {
    orders[orderIndex].paymentId = paymentId;
  }
  orders[orderIndex].updatedAt = new Date();
  return orders[orderIndex];
};
// Initialize with some mock data
const initializeMockData = () => {
  // Sample orders will be created as needed through the API
};
// Initialize mock data
initializeMockData();