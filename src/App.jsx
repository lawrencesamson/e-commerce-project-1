import React, { useState } from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import thumbnail from "./assets/public/image-product-1-thumbnail.jpg";


const App = () => {
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (item) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(i => i.id === item.id);
      if (existingItem) {
        return prevItems.map(i =>
          i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
        );
      } else {
        return [...prevItems, { ...item, image: thumbnail }];
      }
    });
  };

  const handleRemoveFromCart = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  return (
    <div className="h-screen w-full flex flex-col">
      <Header cartItems={cartItems} onRemoveFromCart={handleRemoveFromCart}/>
      <main className="flex-1">
        <Home onAddToCart={handleAddToCart} />
      </main>
    </div>
  );
};

export default App;