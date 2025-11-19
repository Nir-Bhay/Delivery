import React, { useState, useEffect } from 'react';
import { useAuth } from '../App';
import { getOrderHistoryBackend, cancelOrderBackend } from '../services/mockBackend';
import { Order, Role, OrderStatus } from '../types';
import { Button } from './Button';

export const OrderHistory = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  // Security check for cancellation UI
  const canCancel = user && [Role.ADMIN, Role.MANAGER].includes(user.role);

  const fetchOrders = () => {
    if (!user) return;
    const data = getOrderHistoryBackend(user);
    setOrders(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const handleCancel = (orderId: string) => {
    if (!user) return;
    const result = cancelOrderBackend(user, orderId);
    if (result.success) {
      fetchOrders(); // Refresh list
    } else {
      alert(result.message);
    }
  };

  if (loading) return <div className="text-center p-10">Loading archive...</div>;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-800">Order Logs</h2>
      
      {orders.length === 0 ? (
        <p className="text-slate-500">No historical data found.</p>
      ) : (
        <div className="grid gap-6">
          {orders.map((order) => (
            <div key={order._id} className="bg-white rounded-lg shadow border border-slate-200 p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                 <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono text-sm text-slate-400">#{order._id}</span>
                    <StatusBadge status={order.status} />
                 </div>
                 <p className="text-sm text-slate-600">
                   {order.items.map(i => i.itemName).join(', ')}
                 </p>
                 <p className="text-xs text-slate-400 mt-1">
                   {new Date(order.date).toLocaleString()}
                 </p>
              </div>

              <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                <span className="font-bold text-lg">${order.totalAmount}</span>
                
                {/* --- RBAC: CANCEL BUTTON --- */}
                {order.status !== OrderStatus.CANCELLED && (
                  canCancel ? (
                    <Button 
                      variant="danger" 
                      onClick={() => handleCancel(order._id)}
                      className="text-xs"
                    >
                      Cancel Order
                    </Button>
                  ) : (
                    // Optional: Don't render anything, or render disabled state
                    <span className="text-xs text-slate-300 italic select-none" title="Insufficient Permissions">
                      Cancel Locked
                    </span>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const StatusBadge = ({ status }: { status: OrderStatus }) => {
  const styles = {
    [OrderStatus.PLACED]: "bg-green-100 text-green-800 border-green-200",
    [OrderStatus.CANCELLED]: "bg-red-100 text-red-800 border-red-200",
    [OrderStatus.CART]: "bg-gray-100 text-gray-800",
  };

  return (
    <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wide border ${styles[status]}`}>
      {status}
    </span>
  );
};
