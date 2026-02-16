import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ShoppingCart, Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

const CartSidebar = () => {
  const navigate = useNavigate();
  const { 
    cartItems, 
    removeFromCart, 
    updateQuantity,
    cartCount,
    cartTotal,
    isCartOpen,
    setIsCartOpen 
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-gray-900 shadow-2xl z-50 flex flex-col">
        
        {/* En-tête */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-bold">
              Mon panier ({cartCount})
            </h2>
          </div>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Contenu */}
        <div className="flex-1 overflow-y-auto p-6">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingCart className="w-16 h-16 text-gray-300 mb-4" />
              <h3 className="text-lg font-semibold mb-2">
                Votre panier est vide
              </h3>
              <p className="text-gray-500 text-sm">
                Ajoutez vos produits en cliquant sur "Ajouter au panier"
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4 p-4 border rounded-lg">
                  {/* Image */}
                  <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center p-2">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Infos */}
                  <div className="flex-1">
                    <h4 className="font-medium line-clamp-2 mb-1">
                      {item.name}
                    </h4>
                    <p className="text-sm text-gray-500 mb-2">
                      {item.category}
                    </p>
                    
                    {/* Prix et quantité */}
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-blue-600">
                        {item.price.toLocaleString('fr-MA')} DH
                      </span>
                      
                      {/* Contrôle quantité */}
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 bg-gray-100 rounded hover:bg-gray-200"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 bg-gray-100 rounded hover:bg-gray-200"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="p-1 bg-red-100 text-red-600 rounded hover:bg-red-200 ml-2"
                          title="Retirer"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pied de page - Total et checkout */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t">
            <div className="flex justify-between mb-4">
              <span className="font-semibold">Total</span>
              <span className="font-bold text-xl text-blue-600">
                {cartTotal.toLocaleString('fr-MA')} DH
              </span>
            </div>
            <button
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-colors"
              onClick={() => {
                setIsCartOpen(false);
                navigate('/checkout');
              }}
            >
              Procéder au paiement
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;