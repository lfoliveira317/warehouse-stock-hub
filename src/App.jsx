import { useState, useEffect } from 'react';
import Login from './components/Login';
import Navigation from './components/Navigation';
import StockList from './components/StockList';
import Cart from './components/Cart';
import Orders from './components/Orders';
import Admin from './components/Admin';
import { exportToCSV, exportToJSON, loadOrders, saveOrders } from './utils/exportUtils';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [currentView, setCurrentView] = useState('stock');
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  // Check authentication on mount
  useEffect(() => {
    const auth = localStorage.getItem('isAuthenticated');
    const admin = localStorage.getItem('isAdmin');
    if (auth === 'true') {
      setIsAuthenticated(true);
      setIsAdmin(admin === 'true');
    }
    
    // Load orders from localStorage
    const storedOrders = loadOrders();
    setOrders(storedOrders);
  }, []);

  // Save orders to localStorage whenever they change
  useEffect(() => {
    if (orders.length > 0) {
      saveOrders(orders);
    }
  }, [orders]);

  const handleLogin = () => {
    const admin = localStorage.getItem('isAdmin');
    setIsAuthenticated(true);
    setIsAdmin(admin === 'true');
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('username');
    localStorage.removeItem('isAdmin');
    setIsAuthenticated(false);
    setIsAdmin(false);
    setCurrentView('stock');
    setCart([]);
  };

  const handleAddToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
      // Increase quantity if item already in cart
      setCart(cart.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      // Add new item to cart
      setCart([...cart, { ...item, quantity: 1, availableStock: item.quantity }]);
    }
  };

  const handleUpdateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    
    setCart(cart.map(item =>
      item.id === itemId
        ? { ...item, quantity: Math.min(newQuantity, item.availableStock) }
        : item
    ));
  };

  const handleRemoveItem = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to clear the cart?')) {
      setCart([]);
    }
  };

  const handleSubmitOrder = (order) => {
    setOrders([order, ...orders]);
    setCart([]);
    setCurrentView('orders');
  };

  const handleExportCSV = () => {
    exportToCSV(orders);
  };

  const handleExportJSON = () => {
    exportToJSON(orders);
  };

  const handleExportAllOrders = (format) => {
    if (format === 'csv') {
      exportToCSV(orders);
    } else {
      exportToJSON(orders);
    }
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-vh-100 bg-light">
      <Navigation
        cartCount={cart.length}
        onLogout={handleLogout}
        isAdmin={isAdmin}
        currentView={currentView}
        onViewChange={setCurrentView}
      />
      
      {currentView === 'stock' && (
        <StockList onAddToCart={handleAddToCart} />
      )}
      
      {currentView === 'cart' && (
        <Cart
          cart={cart}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onSubmitOrder={handleSubmitOrder}
          onClearCart={handleClearCart}
        />
      )}
      
      {currentView === 'orders' && (
        <Orders
          orders={orders}
          onExportCSV={handleExportCSV}
          onExportJSON={handleExportJSON}
        />
      )}
      
      {currentView === 'admin' && isAdmin && (
        <Admin
          orders={orders}
          onExportAllOrders={handleExportAllOrders}
        />
      )}
    </div>
  );
}

export default App;
