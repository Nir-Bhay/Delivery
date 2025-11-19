import React, { useState } from 'react';
import { useAuth, useCart } from '../App';
import { Button } from './Button';
import { Role } from '../types';
import { placeOrderBackend } from '../services/mockBackend';

export const Cart = () => {
  const { cart, total, clearCart } = useCart();
  const { user } = useAuth();
  const [statusMsg, setStatusMsg] = useState<{type: 'error'|'success', text: string} | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // --- SECURITY LAYER: RBAC CHECK ---
  const canCheckout = user && [Role.ADMIN, Role.MANAGER].includes(user.role);

  const handleCheckout = () => {
    if (!user) return;

    setIsProcessing(true);
    setStatusMsg(null);

    // Simulate network delay
    setTimeout(() => {
      const result = placeOrderBackend(user, { items: cart, totalAmount: total });
      
      if (result.success) {
        setStatusMsg({ type: 'success', text: result.message });
        setTimeout(() => {
            clearCart(); // Clear cart after success
            setStatusMsg(null);
        }, 2000);
      } else {
        setStatusMsg({ type: 'error', text: result.message });
      }
      setIsProcessing(false);
    }, 800);
  };

  if (cart.length === 0 && !statusMsg) {
    return (
      <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-dashed border-slate-300">
        <svg className="w-16 h-16 mx-auto text-slate-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        <h3 className="text-lg font-medium text-slate-900">Your requisitions list is empty</h3>
        <p className="text-slate-500">Add supplies from the restaurant menu.</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Current Requisition</h2>
      
      <div className="bg-white shadow-lg rounded-xl overflow-hidden">
        <div className="p-6 space-y-4">
            {statusMsg && (
                 <div className={`p-4 rounded-md ${statusMsg.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                    {statusMsg.text}
                 </div>
            )}

          {cart.map((item, index) => (
            <div key={index} className="flex justify-between items-center py-3 border-b border-slate-100 last:border-0">
              <div>
                <p className="font-medium text-slate-800">{item.itemName}</p>
                <p className="text-xs text-slate-500">Source: {item.restaurantName}</p>
              </div>
              <span className="font-mono font-medium text-slate-700">${item.price}</span>
            </div>
          ))}
        </div>
        
        <div className="bg-slate-50 p-6 border-t border-slate-200">
          <div className="flex justify-between items-center mb-6">
            <span className="text-slate-600 font-medium">Total Authorized Amount</span>
            <span className="text-2xl font-bold text-slate-900">${total}</span>
          </div>

          {/* --- CONDITIONAL RENDERING BASED ON ROLE --- */}
          {canCheckout ? (
            <Button 
              fullWidth 
              onClick={handleCheckout} 
              disabled={isProcessing || cart.length === 0}
              className={isProcessing ? "animate-pulse" : ""}
            >
              {isProcessing ? 'Authorizing Transaction...' : 'Confirm & Pay'}
            </Button>
          ) : (
            <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-r-md">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-red-700 font-bold">
                    Access Denied
                  </p>
                  <p className="text-sm text-red-600 mt-1">
                    Level 1 clearance (MEMBER) is insufficient for financial authorization. Please contact a Manager or Admin to complete this order.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
