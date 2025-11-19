import React, { useState } from 'react';
import { useAuth } from '../App';
import { Role } from '../types';
import { updatePaymentSettingsBackend } from '../services/mockBackend';
import { Button } from './Button';

export const Settings = () => {
  const { user } = useAuth();
  const [paymentMethod, setPaymentMethod] = useState('Stark Industries Corporate Card');
  const [msg, setMsg] = useState('');

  // --- RBAC: UPDATE PAYMENT ---
  // Only ADMIN can edit.
  const canEditPayment = user?.role === Role.ADMIN;

  const handleSave = () => {
    if (!user) return;
    const res = updatePaymentSettingsBackend(user, paymentMethod);
    setMsg(res.message);
    setTimeout(() => setMsg(''), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">User Profile</h2>
        <div className="bg-white mt-4 p-6 rounded-lg shadow-sm border border-slate-200 flex items-center gap-6">
          <img src={user?.avatar} alt="avatar" className="w-20 h-20 rounded-full bg-slate-100" />
          <div>
            <h3 className="text-xl font-bold">{user?.name}</h3>
            <p className="text-slate-500">{user?.email}</p>
            <div className="mt-2 flex gap-2">
               <span className="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded font-mono">ID: {user?._id}</span>
               <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded font-bold">{user?.role}</span>
               <span className="bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded font-bold">{user?.country}</span>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-slate-800">Financial Configuration</h2>
            {!canEditPayment && (
                <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded border border-amber-100">
                    READ ONLY MODE
                </span>
            )}
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 relative">
            {/* Overlay for non-admins to strictly prevent interaction visually if desired, though disabled input is enough */}
            
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Default Payment Method</label>
                    <input 
                        type="text" 
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        disabled={!canEditPayment}
                        className={`w-full p-3 rounded border ${
                            canEditPayment 
                            ? 'border-slate-300 focus:ring-2 focus:ring-blue-500' 
                            : 'border-slate-100 bg-slate-50 text-slate-400 cursor-not-allowed'
                        }`}
                    />
                    {!canEditPayment && (
                        <p className="text-xs text-red-500 mt-2">
                            * Requires ADMIN clearance (Nick Fury) to modify protocols.
                        </p>
                    )}
                </div>

                {canEditPayment && (
                    <Button onClick={handleSave}>
                        Update Protocol
                    </Button>
                )}
                
                {msg && <p className="text-green-600 text-sm font-medium animate-fade-in">{msg}</p>}
            </div>
        </div>
      </div>
    </div>
  );
};
