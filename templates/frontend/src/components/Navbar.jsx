import React, { useState } from 'react';
import { Search, Moon, Sun, ShoppingCart, Menu, Camera, X, Heart } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useWishlist } from '../contexts/WishlistContext';
import { useCart } from '../contexts/CartContext'; // IMPORTANT: Ajout du contexte panier

const Navbar = ({ onImageSearchClick, onTextSearch }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const { theme, toggleTheme } = useTheme();
  const { wishlistCount, setIsWishlistOpen } = useWishlist();
  const { cartCount, setIsCartOpen } = useCart(); // IMPORTANT: Récupération des fonctions panier
  
  const isDarkMode = theme === 'dark';

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim() && onTextSearch) {
      onTextSearch(searchQuery);
    }
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border bg-card/80 backdrop-blur-md">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between gap-4">

            {/* Logo */}
            <a href="/" className="flex items-center gap-2 shrink-0 text-decoration-none">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-primary/80 flex items-center justify-center shadow-lg">
                <Camera className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="hidden sm:block font-bold text-xl bg-gradient-to-r from-primary to-orange-400 bg-clip-text text-transparent">
                VisioShop
              </span>
            </a>

            {/* Barre de recherche desktop */}
            <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-xl items-center gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder="Rechercher des produits..."
                  className="w-full h-10 pl-10 pr-4 rounded-md border border-transparent bg-muted text-foreground focus:bg-card focus:border-primary focus:outline-none transition-all"
                />
              </div>
              <button
                type="submit"
                className="h-10 px-4 flex items-center justify-center rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium"
              >
                Rechercher
              </button>
              <button
                type="button"
                onClick={onImageSearchClick}
                className="h-10 w-10 flex items-center justify-center rounded-md border border-border hover:bg-primary/10 hover:border-primary text-primary transition-colors"
                title="Recherche par image"
              >
                <Camera className="w-4 h-4" />
              </button>
            </form>

            {/* Actions droite */}
            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                className="hidden sm:flex h-10 w-10 items-center justify-center rounded-md hover:bg-muted text-foreground"
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* Bouton Wishlist */}
              <button
                onClick={() => setIsWishlistOpen(true)}
                className="relative h-10 w-10 flex items-center justify-center rounded-md hover:bg-muted text-foreground transition-all group"
                title="Ma liste de souhaits"
              >
                <Heart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-xs font-bold flex items-center justify-center text-white shadow-lg animate-in zoom-in">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Bouton Panier - MODIFIÉ avec setIsCartOpen */}
              <button
                onClick={() => setIsCartOpen(true)} // IMPORTANT: Ouvre la sidebar panier
                className="relative h-10 w-10 flex items-center justify-center rounded-md hover:bg-muted text-foreground transition-all group"
                title="Mon panier"
              >
                <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                {cartCount > 0 ? (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-blue-600 text-xs font-bold flex items-center justify-center text-white shadow-lg animate-in zoom-in">
                    {cartCount}
                  </span>
                ) : (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-xs font-bold flex items-center justify-center text-primary-foreground shadow-lg">
                    0
                  </span>
                )}
              </button>

              {/* Menu mobile */}
              <button
                className="md:hidden h-10 w-10 flex items-center justify-center rounded-md hover:bg-muted text-foreground"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Menu mobile - MODIFIÉ avec bouton panier */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          ></div>

          <div className="relative w-80 bg-card h-full shadow-2xl p-6 flex flex-col gap-6 animate-in slide-in-from-right duration-300">
            <div className="flex justify-between items-center">
              <span className="font-bold text-lg text-foreground">Menu</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 hover:bg-muted rounded-full">
                <X className="w-5 h-5 text-foreground" />
              </button>
            </div>

            {/* Recherche mobile */}
            <form onSubmit={(e) => { handleSearchSubmit(e); setIsMobileMenuOpen(false); }} className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Rechercher..."
                className="w-full h-10 pl-10 pr-4 rounded-md border border-border bg-muted text-foreground focus:outline-none focus:border-primary"
              />
            </form>

            {/* Actions mobiles */}
            <div className="flex flex-col gap-3">
              {/* Bouton Wishlist */}
              <button
                onClick={() => {
                  setIsWishlistOpen(true);
                  setIsMobileMenuOpen(false);
                }}
                className="flex items-center gap-3 w-full p-3 rounded-lg border border-border hover:bg-red-500/10 hover:border-red-500 text-red-500 transition-all font-medium group"
              >
                <Heart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="flex-1 text-left">Ma liste ({wishlistCount})</span>
              </button>

              {/* Bouton Panier - AJOUTÉ */}
              <button
                onClick={() => {
                  setIsCartOpen(true);
                  setIsMobileMenuOpen(false);
                }}
                className="flex items-center gap-3 w-full p-3 rounded-lg border border-border hover:bg-blue-500/10 hover:border-blue-600 text-blue-600 transition-all font-medium group"
              >
                <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="flex-1 text-left">Mon panier ({cartCount})</span>
              </button>

              {/* Bouton Recherche par image */}
              <button
                onClick={() => {
                  onImageSearchClick();
                  setIsMobileMenuOpen(false);
                }}
                className="flex items-center gap-3 w-full p-3 rounded-lg border border-border hover:bg-primary/10 hover:border-primary text-primary transition-all font-medium"
              >
                <Camera className="w-5 h-5" />
                Recherche par image
              </button>

              {/* Bouton Thème */}
              <button
                onClick={toggleTheme}
                className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-muted text-foreground transition-all"
              >
                {isDarkMode ? (
                  <>
                    <Sun className="w-5 h-5" /> Mode Clair
                  </>
                ) : (
                  <>
                    <Moon className="w-5 h-5" /> Mode Sombre
                  </>
                )}
              </button>
            </div>

            {/* Pied du menu mobile avec total panier (optionnel) */}
            {cartCount > 0 && (
              <div className="mt-auto pt-4 border-t border-border">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Articles dans le panier:</span>
                  <span className="font-bold text-foreground">{cartCount}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;