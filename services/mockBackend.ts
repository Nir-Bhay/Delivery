import { Role, User, Restaurant, Order, OrderStatus } from '../types';
import { MOCK_RESTAURANTS } from '../constants';

// Local Storage Keys
const ORDERS_KEY = 'avengers_app_orders';

/**
 * Simulates Middleware: Checks if a user has permission for an action.
 */
export const checkPermission = (user: User | null, allowedRoles: Role[]): boolean => {
  if (!user) return false;
  return allowedRoles.includes(user.role);
};

/**
 * Simulates API: Get Restaurants (Filtered by Country)
 */
export const getRestaurants = (user: User | null): Restaurant[] => {
  if (!user) return [];
  
  if (user.country === 'ALL') {
    return MOCK_RESTAURANTS;
  }
  
  return MOCK_RESTAURANTS.filter(r => r.country === user.country);
};

/**
 * Simulates API: Place Order (With Role Check)
 */
export const placeOrderBackend = (user: User, orderData: Partial<Order>): { success: boolean; message: string; order?: Order } => {
  // Middleware Check
  if (!checkPermission(user, [Role.ADMIN, Role.MANAGER])) {
    return { success: false, message: 'Access Denied: Members cannot initiate checkout payments.' };
  }

  const newOrder: Order = {
    _id: `ord_${Date.now()}`,
    userId: user._id,
    items: orderData.items || [],
    totalAmount: orderData.totalAmount || 0,
    status: OrderStatus.PLACED,
    date: new Date().toISOString(),
  };

  // Save to "DB"
  const existingOrdersStr = localStorage.getItem(ORDERS_KEY);
  const existingOrders: Order[] = existingOrdersStr ? JSON.parse(existingOrdersStr) : [];
  const updatedOrders = [newOrder, ...existingOrders];
  localStorage.setItem(ORDERS_KEY, JSON.stringify(updatedOrders));

  return { success: true, message: 'Order placed successfully!', order: newOrder };
};

/**
 * Simulates API: Cancel Order (With Role Check)
 */
export const cancelOrderBackend = (user: User, orderId: string): { success: boolean; message: string } => {
  // Middleware Check
  if (!checkPermission(user, [Role.ADMIN, Role.MANAGER])) {
    return { success: false, message: 'Access Denied: Only Admins or Managers can cancel orders.' };
  }

  const existingOrdersStr = localStorage.getItem(ORDERS_KEY);
  if (!existingOrdersStr) return { success: false, message: 'Order not found' };

  const orders: Order[] = JSON.parse(existingOrdersStr);
  const updatedOrders = orders.map(o => {
    if (o._id === orderId) {
      return { ...o, status: OrderStatus.CANCELLED };
    }
    return o;
  });

  localStorage.setItem(ORDERS_KEY, JSON.stringify(updatedOrders));
  return { success: true, message: 'Order cancelled.' };
};

/**
 * Simulates API: Update Payment Settings (Strictly Admin)
 */
export const updatePaymentSettingsBackend = (user: User, method: string): { success: boolean; message: string } => {
  if (!checkPermission(user, [Role.ADMIN])) {
    return { success: false, message: 'Access Denied: Restricted to Admin Level 10.' };
  }
  
  // Simulate success
  return { success: true, message: `Payment gateway updated to ${method}` };
};

/**
 * Simulates API: Get Order History
 */
export const getOrderHistoryBackend = (user: User): Order[] => {
  const existingOrdersStr = localStorage.getItem(ORDERS_KEY);
  const orders: Order[] = existingOrdersStr ? JSON.parse(existingOrdersStr) : [];
  
  // Admins/Managers see all orders? For this demo, let's say they see all orders to manage them.
  // Members see their own.
  if (user.role === Role.MEMBER) {
    return orders.filter(o => o.userId === user._id);
  }
  return orders;
};
