import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, ArrowLeft, Truck, ShieldCheck, Share2, Star } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';

const ProductDetails = () => {
  const { state } = useLocation(); // On récupère les données passées par le ProductCard
  const navigate = useNavigate();
  const { addToCart, setIsCartOpen } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  // Si on arrive sur cette page sans données (ex: refresh direct), on retourne à l'accueil
  if (!state || !state.product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">Produit introuvable</h2>
        <button onClick={() => navigate('/')} className="bg-blue-600 text-white px-4 py-2 rounded">
          Retour à l'accueil
        </button>
      </div>
    );
  }

  const { product } = state;
  const isLiked = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product);
    setIsCartOpen(true); // Ouvre le tiroir panier pour confirmer
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 pt-20 pb-10 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Bouton Retour */}
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center text-gray-500 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" /> Retour aux résultats
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* COLONNE GAUCHE : IMAGE */}
          <div className="space-y-4">
            <div className="aspect-square bg-gray-50 dark:bg-gray-900 rounded-3xl overflow-hidden flex items-center justify-center border border-gray-100 dark:border-gray-800 p-8">
              <img 
                src={product.image || product.image_url} 
                alt={product.name} 
                className="w-full h-full object-contain mix-blend-multiply transition-transform hover:scale-110 duration-500" 
              />
            </div>
          </div>

          {/* COLONNE DROITE : INFOS */}
          <div className="flex flex-col">
            <div className="mb-2">
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                {product.category}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
              {product.name}
            </h1>

            {/* Note et Avis */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-5 h-5 ${i < 4 ? "fill-current" : "text-gray-300"}`} />
                ))}
              </div>
              <span className="text-sm text-gray-500 font-medium">(124 avis)</span>
            </div>

            {/* Prix */}
            <div className="text-4xl font-bold text-gray-900 dark:text-white mb-8 flex items-baseline gap-3">
              {product.price.toLocaleString('fr-MA')} <span className="text-xl text-gray-500 font-normal">DH</span>
            </div>

            {/* Boutons d'action */}
            <div className="flex gap-4 mb-8">
              <button 
                onClick={handleAddToCart}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 rounded-xl font-bold text-lg shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-6 h-6" /> Ajouter au panier
              </button>
              
              <button 
                onClick={() => toggleWishlist(product)}
                className={`p-4 rounded-xl border-2 transition-all ${
                  isLiked 
                    ? "border-red-500 bg-red-50 text-red-600" 
                    : "border-gray-200 hover:border-gray-300 text-gray-400"
                }`}
              >
                <Heart className={`w-6 h-6 ${isLiked ? "fill-current" : ""}`} />
              </button>
            </div>

            {/* Réassurances (Livraison, Garantie...) */}
            <div className="space-y-4 border-t border-gray-100 pt-6">
              <div className="flex items-center gap-3 text-gray-600">
                <Truck className="w-5 h-5 text-blue-600" />
                <span>Livraison gratuite partout au Maroc</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <ShieldCheck className="w-5 h-5 text-green-600" />
                <span>Garantie constructeur 2 ans</span>
              </div>
            </div>

            {/* Description (Fictive pour l'instant) */}
            <div className="mt-8">
              <h3 className="font-bold text-lg mb-2">Description</h3>
              <p className="text-gray-500 leading-relaxed">
                Ce produit authentique de la catégorie {product.category} allie design élégant et performance. 
                Idéal pour un usage quotidien, il a été sélectionné par notre IA pour sa qualité exceptionnelle.
              </p>
            </div>

          </div>
        </div>

        {/* SECTION IA : Produits similaires (À implémenter plus tard si tu veux) */}
        {/* Tu pourrais réutiliser la grille de ProductCard ici en filtrant par catégorie */}
      </div>
    </div>
  );
};

export default ProductDetails;