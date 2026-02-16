import React from 'react';
import { X, Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useWishlist } from '../contexts/WishlistContext';

const WishlistSidebar = () => {
  const { 
    wishlistItems, 
    removeFromWishlist, 
    wishlistCount,
    isWishlistOpen,
    setIsWishlistOpen 
  } = useWishlist();

  if (!isWishlistOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
        onClick={() => setIsWishlistOpen(false)}
      />

      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-gray-900 shadow-2xl z-50">
        <div className="flex flex-col h-full">
          
          {/* En-tête */}
          <div className="flex items-center justify-between p-6 border-b">
            <div className="flex items-center gap-2">
              <Heart className="w-6 h-6 text-red-500 fill-current" />
              <h2 className="text-xl font-bold">
                Mes favoris ({wishlistCount})
              </h2>
            </div>
            <button 
              onClick={() => setIsWishlistOpen(false)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Contenu */}
          <div className="flex-1 overflow-y-auto p-6">
            {wishlistItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <Heart className="w-16 h-16 text-gray-300 mb-4" />
                <h3 className="text-lg font-semibold mb-2">
                  Votre wishlist est vide
                </h3>
                <p className="text-gray-500 text-sm">
                  Ajoutez vos produits préférés en cliquant sur le cœur
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {wishlistItems.map((item) => (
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
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-blue-600">
                          {item.price} DH
                        </span>
                        <div className="flex gap-2">
                          <button 
                            className="p-2 bg-blue-600 text-white rounded-lg"
                            title="Ajouter au panier"
                          >
                            <ShoppingCart className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => removeFromWishlist(item.id)}
                            className="p-2 bg-red-500 text-white rounded-lg"
                            title="Retirer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default WishlistSidebar;