import { Order, OrderItem, createOrder, findOrdersByPatientId, updateOrderStatus, updatePaymentStatus } from '../models/Order';
import { updateMedicineStock } from '../models/Medicine';
export const createMedicineOrder = (patientId: string, pharmacyId: string, items: OrderItem[], prescriptionId?: string): Order | null => {
  // Calculate total amount
  const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  // Create order
  const order = createOrder({
    patientId,
    pharmacyId,
    items,
    totalAmount,
    prescriptionId,
    status: 'pending',
    paymentStatus: 'pending'
  });
  return order;
};
export const getPatientOrders = (patientId: string): Order[] => {
  return findOrdersByPatientId(patientId);
};
export const confirmOrder = (orderId: string): Order | null => {
  const updatedOrder = updateOrderStatus(orderId, 'confirmed');
  return updatedOrder || null;
};
export const cancelOrder = (orderId: string): Order | null => {
  const updatedOrder = updateOrderStatus(orderId, 'cancelled');
  return updatedOrder || null;
};
// Mock payment processing
export const processPayment = async (orderId: string, paymentMethod: 'cash' | 'online' | 'insurance'): Promise<{
  success: boolean;
  paymentId?: string;
  error?: string;
}> => {
  // In a real app, this would integrate with a payment gateway
  // For now, simulate a successful payment
  try {
    // Generate a mock payment ID
    const paymentId = `PAY-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
    // Update order with payment info
    const updatedOrder = updatePaymentStatus(orderId, 'completed', paymentId);
    if (!updatedOrder) {
      return {
        success: false,
        error: 'Order not found'
      };
    }
    // Update inventory (reduce stock)
    for (const item of updatedOrder.items) {
      updateMedicineStock(updatedOrder.pharmacyId, item.medicineId, -item.quantity);
    }
    return {
      success: true,
      paymentId
    };
  } catch (error) {
    return {
      success: false,
      error: 'Payment processing failed'
    };
  }
};