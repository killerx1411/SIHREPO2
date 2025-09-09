import { createMedicineOrder, getPatientOrders, confirmOrder, cancelOrder, processPayment } from '../services/OrderService';
export const handleCreateOrder = (req: any, res: any) => {
  const {
    pharmacyId,
    items,
    prescriptionId
  } = req.body;
  const patientId = req.user.id;
  if (!pharmacyId || !items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Pharmacy ID and valid items array are required'
    });
  }
  try {
    const order = createMedicineOrder(patientId, pharmacyId, items, prescriptionId);
    if (!order) {
      return res.status(400).json({
        success: false,
        message: 'Failed to create order'
      });
    }
    return res.status(201).json({
      success: true,
      data: order
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'An error occurred while creating the order'
    });
  }
};
export const handleGetPatientOrders = (req: any, res: any) => {
  const patientId = req.user.id;
  try {
    const orders = getPatientOrders(patientId);
    return res.status(200).json({
      success: true,
      data: orders
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'An error occurred while fetching orders'
    });
  }
};
export const handleConfirmOrder = (req: any, res: any) => {
  const {
    orderId
  } = req.params;
  const patientId = req.user.id;
  if (!orderId) {
    return res.status(400).json({
      success: false,
      message: 'Order ID is required'
    });
  }
  try {
    const order = confirmOrder(orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }
    // Verify that the order belongs to this patient
    if (order.patientId !== patientId) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to confirm this order'
      });
    }
    return res.status(200).json({
      success: true,
      data: order
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'An error occurred while confirming the order'
    });
  }
};
export const handleCancelOrder = (req: any, res: any) => {
  const {
    orderId
  } = req.params;
  const patientId = req.user.id;
  if (!orderId) {
    return res.status(400).json({
      success: false,
      message: 'Order ID is required'
    });
  }
  try {
    const order = cancelOrder(orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }
    // Verify that the order belongs to this patient
    if (order.patientId !== patientId) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to cancel this order'
      });
    }
    return res.status(200).json({
      success: true,
      data: order
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'An error occurred while cancelling the order'
    });
  }
};
export const handleProcessPayment = async (req: any, res: any) => {
  const {
    orderId,
    paymentMethod
  } = req.body;
  const patientId = req.user.id;
  if (!orderId || !paymentMethod) {
    return res.status(400).json({
      success: false,
      message: 'Order ID and payment method are required'
    });
  }
  try {
    // In a real app, verify that the order belongs to this patient
    const result = await processPayment(orderId, paymentMethod);
    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: result.error || 'Payment processing failed'
      });
    }
    return res.status(200).json({
      success: true,
      data: {
        paymentId: result.paymentId
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'An error occurred while processing payment'
    });
  }
};