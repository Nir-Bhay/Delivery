import React, { useMemo } from 'react';
import { useAuth, useCart } from '../App';
import { getRestaurants } from '../services/mockBackend';
import { Button } from './Button';
import { OrderItem } from '../types';

export const RestaurantList = () => {
  const { user } = useAuth();
  const { addToCart } = useCart();

  // --- BONUS OBJECTIVE: REGION LOCK ---
  // The service 'getRestaurants' filters internally based on user.country
  const restaurants = useMemo(() => getRestaurants(user), [user]);

  const handleAdd = (item: any, restName: string, restId: string) => {
    const orderItem: OrderItem = {
      ...item,
      restaurantId: restId,
      restaurantName: restName
    };
    addToCart(orderItem);
  };

  if (restaurants.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-slate-700">No Restaurants Found</h2>
        <p className="text-slate-500">It seems there are no approved vendors in your region ({user?.country}).</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Secure Supply Chain</h2>
          <p className="text-slate-500 mt-1">
            Showing available vendors for region: <span className="font-mono font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">{user?.country}</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {restaurants.map((restaurant) => (
          <div key={restaurant._id} className="bg-white rounded-xl shadow-sm overflow-hidden border border-slate-100 hover:shadow-md transition-shadow">
            <div className="h-48 overflow-hidden relative">
              <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                <h3 className="text-white text-xl font-bold">{restaurant.name}</h3>
                <span className="text-xs font-bold bg-white/20 backdrop-blur text-white px-2 py-1 rounded">
                  {restaurant.country}
                </span>
              </div>
            </div>
            <div className="p-4">
              <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Menu Items</h4>
              <div className="space-y-4">
                {restaurant.menu.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center group">
                    <div>
                      <p className="font-medium text-slate-800">{item.itemName}</p>
                      <p className="text-xs text-slate-500">{item.description}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-slate-700">${item.price}</span>
                      <Button 
                        onClick={() => handleAdd(item, restaurant.name, restaurant._id)}
                        variant="secondary" 
                        className="text-xs py-1 px-3"
                      >
                        Add
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
