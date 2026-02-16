import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { WishlistProvider } from './contexts/WishlistContext';
import { CartProvider } from './contexts/CartContext'; 
import { ThemeProvider } from "./contexts/ThemeContext";

import Index from "./pages/Index";
import CheckoutPage from './components/CheckoutPage'; 
import ProductDetails from './components/ProductDetails';

import WishlistSidebar from "./components/WishlistSidebar";
import CartSidebar from "./components/CartSidebar"; 
// import Navbar from "./components/Navbar";

const App = () => {
  return (
    <ThemeProvider>
      <WishlistProvider>
        <CartProvider> 
          <BrowserRouter>
            <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
              
              <WishlistSidebar />
              <CartSidebar /> 
              
              

              <Routes>
                <Route path="/" element={<Index />} />
                
                <Route path="/product/:id" element={<ProductDetails />} />
                
                <Route path="/checkout" element={<CheckoutPage />} />
                
                <Route path="*" element={
                  <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
                    <h1 className="text-4xl font-bold text-gray-400">404</h1>
                    <p className="text-lg">Oups ! Cette page n'existe pas.</p>
                    <a href="/" className="text-blue-600 hover:underline">Retour à l'accueil</a>
                  </div>
                } />
              </Routes>
              
            </div>
          </BrowserRouter>
        </CartProvider>
      </WishlistProvider>
    </ThemeProvider>
  );
};

export default App;