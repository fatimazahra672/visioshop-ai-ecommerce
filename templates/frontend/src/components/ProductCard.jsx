import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Heart, Eye, ShoppingCart, Image as ImageIcon } from 'lucide-react';
import { useWishlist } from '../contexts/WishlistContext';
import { useCart } from '../contexts/CartContext';

const cn = (...classes) => classes.filter(Boolean).join(' ');

const ProductCard = ({ product, onClick }) => { 
  const [imageLoaded, setImageLoaded] = useState(false);
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [showToast, setShowToast] = useState(false); 

  
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart(); 

  const isLiked = isInWishlist(product.id);

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const handleWishlistClick = (e) => {
    e.stopPropagation();
    if (isLiked) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product); // Utilise la fonction du contexte
    
    // Afficher une notification
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
    
  };

  const handleButtonClick = (e, action) => {
    e.stopPropagation();
    if (action) {
      action(product);
    } else {
      navigate(`/product/${product.id}`, { state: { product } });
    }
  };

  return (
    <>
      <div
        className="group relative bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col h-full"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => onClick && onClick(product)}
      >
        <div className="relative aspect-square overflow-hidden bg-card flex items-center justify-center p-6">
          
          {!imageLoaded && !imageError && (
            <div className="absolute inset-0 bg-muted animate-pulse" />
          )}

          {imageError ? (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
              <ImageIcon className="w-12 h-12 mb-2" />
              <p className="text-xs">Image non disponible</p>
            </div>
          ) : (
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
              crossOrigin="anonymous"
              className={cn(
                "w-full h-full object-contain transition-all duration-700 ease-out will-change-transform opacity-100",
                isHovered ? "scale-110" : "scale-100"
              )}
              style={{
                imageRendering: 'crisp-edges'
              }}
            />
          )}

          <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
            {discount && (
              <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm">
                -{discount}%
              </span>
            )}
            {product.similarity && (
              <span className="bg-black/70 backdrop-blur-sm text-white text-[10px] font-medium px-2 py-1 rounded border border-white/20">
                {product.similarity}% Match
              </span>
            )}
          </div>

          <button
            onClick={handleWishlistClick}
            className={cn(
              "absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all duration-300 shadow-sm z-10",
              isLiked 
                ? "bg-red-500 text-white opacity-100 translate-x-0"
                : `bg-white/80 text-gray-600 hover:text-red-500 hover:bg-white ${
                    isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2"
                  }`
            )}
            title={isLiked ? "Retirer des favoris" : "Ajouter aux favoris"}
          >
            <Heart 
              className={cn(
                "w-4 h-4 transition-all",
                isLiked && "fill-current scale-110"
              )} 
            />
          </button>

          <div className={cn(
            "absolute inset-x-0 bottom-0 p-4 flex gap-2 justify-between items-end bg-gradient-to-t from-black/60 via-black/30 to-transparent transition-all duration-300 z-20",
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}>
            <button 
              onClick={(e) => handleButtonClick(e, onClick)}
              className="flex-1 bg-white/90 backdrop-blur-sm text-gray-900 py-2.5 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2 hover:bg-white transition-colors shadow-lg"
            >
              <Eye className="w-4 h-4" />
              <span className="hidden sm:inline">Détails</span>
            </button>

            <button 
              onClick={handleAddToCart} // Changé ici
              className="flex-[1.5] bg-blue-600 text-white py-2.5 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors shadow-lg border border-transparent"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="truncate">Ajouter</span>
            </button>
          </div>
        </div>

        <div className="p-4 flex flex-col flex-grow">
          <div className="mb-1">
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded-full">
              {product.category}
            </span>
          </div>

          <h3 className="font-bold text-foreground text-sm line-clamp-2 mb-2 flex-grow" title={product.name}>
            {product.name}
          </h3>

          <div className="flex items-center gap-1 mb-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "w-3 h-3",
                    i < Math.floor(product.rating || 4)
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-gray-200 fill-gray-100"
                  )}
                />
              ))}
            </div>
            <span className="text-xs text-gray-400 ml-1">
              ({product.reviews?.toLocaleString() || 0})
            </span>
          </div>

          <div className="flex items-end justify-between mt-auto">
            <div className="flex flex-col">
              {product.originalPrice && (
                <span className="text-xs text-muted-foreground line-through mb-0.5">
                  {product.originalPrice.toLocaleString('fr-MA')} DH
                </span>
              )}
              <span className="text-lg font-extrabold text-foreground">
                {product.price.toLocaleString('fr-MA')} <span className="text-xs font-normal text-muted-foreground">DH</span>
              </span>
            </div>
            
            <button 
              onClick={handleAddToCart} // Changé ici
              className="lg:hidden bg-gray-100 p-2 rounded-full text-gray-900 hover:bg-blue-600 hover:text-white transition-colors"
              title="Ajouter au panier"
            >
              <ShoppingCart className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {showToast && (
        <div className="fixed bottom-4 right-4 z-50 animate-slide-up">
          <div className="bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3">
            <ShoppingCart className="w-5 h-5" />
            <span>{product.name} ajouté au panier !</span>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductCard;