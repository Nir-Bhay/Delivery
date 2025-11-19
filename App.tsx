import React, { useState, useMemo, useEffect, createContext, useContext } from 'react';
import { MOCK_USERS } from './constants';
import { User, Role, OrderItem } from './types';
import { Button } from './components/Button';
import { Layout } from './components/Layout';
import { RestaurantList } from './components/RestaurantList';
import { Cart } from './components/Cart';
import { OrderHistory } from './components/OrderHistory';
import { Settings } from './components/Settings';
import { placeOrderBackend } from './services/mockBackend';

// --- Contexts ---

interface AuthContextType {
  user: User | null;
  login: (userId: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};

interface CartContextType {
  cart: OrderItem[];
  addToCart: (item: OrderItem) => void;
  clearCart: () => void;
  total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};

// --- Views ---

type View = 'LOGIN' | 'RESTAURANTS' | 'CART' | 'ORDERS' | 'SETTINGS';

const App = () => {
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [currentView, setCurrentView] = useState<View>('LOGIN');

  const login = (userId: string) => {
    const foundUser = MOCK_USERS.find(u => u._id === userId);
    if (foundUser) {
      setUser(foundUser);
      setCurrentView('RESTAURANTS');
      setCart([]); // Clear cart on new login
    }
  };

  const logout = () => {
    setUser(null);
    setCurrentView('LOGIN');
    setCart([]);
  };

  const addToCart = (item: OrderItem) => {
    setCart(prev => [...prev, item]);
  };

  const clearCart = () => {
    setCart([]);
  };

  const total = useMemo(() => cart.reduce((acc, item) => acc + item.price, 0), [cart]);

  // If not logged in, force login view
  useEffect(() => {
    if (!user) setCurrentView('LOGIN');
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      <CartContext.Provider value={{ cart, addToCart, clearCart, total }}>
        {user ? (
          <Layout currentView={currentView} setView={setCurrentView}>
            {currentView === 'RESTAURANTS' && <RestaurantList />}
            {currentView === 'CART' && <Cart />}
            {currentView === 'ORDERS' && <OrderHistory />}
            {currentView === 'SETTINGS' && <Settings />}
          </Layout>
        ) : (
          <LoginScreen />
        )}
      </CartContext.Provider>
    </AuthContext.Provider>
  );
};

const LoginScreen = () => {
  const { login } = useAuth();
  const [selectedId, setSelectedId] = useState(MOCK_USERS[0]._id);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800">S.H.I.E.L.D. Eats</h1>
          <p className="text-slate-500 mt-2">Secure Food Logistics Terminal</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Select Identity</label>
            <select 
              className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
            >
              {MOCK_USERS.map(u => (
                <option key={u._id} value={u._id}>
                  {u.name} — {u.role} ({u.country})
                </option>
              ))}
            </select>
          </div>
          
          <Button fullWidth onClick={() => login(selectedId)}>
            Authenticate
          </Button>

          <div className="bg-blue-50 p-4 rounded-lg text-xs text-blue-800 mt-6">
            <p className="font-bold mb-1">Security Protocols:</p>
            <ul className="list-disc pl-4 space-y-1">
              <li><span className="font-semibold">Nick Fury (Admin):</span> Full Access. Sees ALL regions.</li>
              <li><span className="font-semibold">Cap (Manager):</span> Can checkout/cancel. US Region only.</li>
              <li><span className="font-semibold">Thanos (Member):</span> View Menu/Add Cart only. IN Region only.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
