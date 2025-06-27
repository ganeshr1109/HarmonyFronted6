import React, { useEffect, useState, createContext, useContext } from "react";
import toast from 'react-hot-toast';

const Context = createContext();

export const StateContext = ({ children }) => {
  const [showCart, setShowCart] = useState(false);
  const [cartItems, setCartItems] = useState(() => {
    const storedItems = localStorage.getItem('cartItems');
    return storedItems ? JSON.parse(storedItems) : [];
  });
  const [totalPrice, setTotalPrice] = useState(() => {
    return parseFloat(localStorage.getItem('totalPrice')) || 0;
  });
  const [totalQuantity, setTotalQuantity] = useState(() => {
    return parseInt(localStorage.getItem('totalQuantity')) || 0;
  });
  const [qty, setQty] = useState(1);

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    localStorage.setItem('totalPrice', totalPrice.toString());
    localStorage.setItem('totalQuantity', totalQuantity.toString());
  }, [cartItems, totalPrice, totalQuantity]);

  const toggleCartItemQuantity = (id, value) => {
  const product = cartItems.find(item => item.id === id);
  if (!product) return;

  const updatedItems = cartItems.map(item => {
    if (item.id === id) {
      const newQty = value === 'inc' ? item.quantity + 1 : item.quantity - 1;
      return { ...item, quantity: newQty < 1 ? 1 : newQty };
    }
    return item;
  });

  // Correct reduce usage to calculate total price and quantity
  const newTotalPrice = updatedItems.reduce((acc, item) => {
    const price = parseFloat(item.price.replace(/,/g, ""));
    return acc + price * item.quantity;
  }, 0);

  const newTotalQty = updatedItems.reduce((acc, item) => acc + item.quantity, 0);

  console.log(newTotalPrice, 'newTotalPrice');
  console.log(newTotalQty, 'newTotalQty');

  setCartItems(updatedItems);
  setTotalPrice(newTotalPrice);
  setTotalQuantity(newTotalQty);
};


 const onRemove = (product) => {
  const filtered = cartItems.filter(item => item.id !== product.id);

  const newTotalPrice = filtered.reduce((acc, item) => {
    const price = parseFloat(item.price.toString().replace(/,/g, ""));
    return acc + price * item.quantity;
  }, 0);

  const newTotalQty = filtered.reduce((acc, item) => acc + item.quantity, 0);

  setCartItems(filtered);
  setTotalPrice(newTotalPrice);
  setTotalQuantity(newTotalQty);
};


  const onAdd = (product, quantity) => {
  const existing = cartItems.find(item => item.id === product.id);
  let updatedCart;

  if (existing) {
    updatedCart = cartItems.map(item =>
      item.id === product.id
        ? { ...item, quantity: item.quantity + quantity }
        : item
    );
  } else {
    updatedCart = [...cartItems, { ...product, quantity }];
  }

  // Convert string price with commas to float before calculation
  const newTotalPrice = updatedCart.reduce((acc, item) => {
    const price = parseFloat(item.price.toString().replace(/,/g, ""));
    return acc + price * item.quantity;
  }, 0);

  const newTotalQty = updatedCart.reduce((acc, item) => acc + item.quantity, 0);

  setCartItems(updatedCart);
  setTotalPrice(newTotalPrice);
  setTotalQuantity(newTotalQty);
  toast.success(`${quantity} ${product.title} added to cart.`);
};


  const incQnty = () => setQty(prev => prev + 1);
  const decQnty = () => setQty(prev => (prev - 1 < 1 ? 1 : prev - 1));

  return (
    <Context.Provider value={{
      showCart,
      setShowCart,
      cartItems,
      setCartItems,
      totalPrice,
      setTotalPrice,
      totalQuantity,
      setTotalQuantity,
      qty,
      incQnty,
      decQnty,
      onAdd,
      toggleCartItemQuantity,
      onRemove,
    }}>
      {children}
    </Context.Provider>
  );
};

export const useStateContext = () => useContext(Context);
