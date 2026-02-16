import React, { useState, useEffect, useRef, useCallback } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import ImageSearch from '../components/ImageSearch';
import ProductGrid from '../components/ProductGrid';
import SearchResults from '../components/SearchResults';
import Loader from '../components/Loader';
import { getRandomProducts, searchProductsBySimilarity, searchProductsByText } from '../data/products';

const CATEGORY_DATA = {
  smartphones: {
    names: ["iPhone 14 Pro", "Samsung Galaxy S23", "Xiaomi Redmi Note", "Google Pixel 7", "Sony Xperia 5", "Oppo Find X5", "OnePlus 11"],
    basePrice: 499.00
  },
  montres: {
    names: ["Rolex Submariner", "Omega Speedmaster", "Seiko Prospex", "Casio Vintage", "Tag Heuer Carrera", "Apple Watch Ultra", "Fossil Gen 6"],
    basePrice: 120.00
  },
  chaises: {
    names: ["Chaise Scandinave", "Fauteuil Velours", "Chaise de Bureau Ergo", "Tabouret Industriel", "Chaise Salle à Manger", "Fauteuil Club", "Chaise Pliante Bois"],
    basePrice: 45.00
  },
  casques: {
    names: ["Sony WH-1000XM5", "Bose QuietComfort", "AirPods Max", "JBL Tune 510", "Sennheiser Momentum", "Marshall Major IV"],
    basePrice: 89.00
  },
  chaussures: {
    names: ["Nike Air Force 1", "Adidas Stan Smith", "Puma Suede", "New Balance 550", "Jordan Retro High", "Converse Chuck Taylor"],
    basePrice: 65.00
  },
  default: {
    names: ["Article Tendance", "Produit Premium", "Meilleure Vente", "Nouveauté", "Exclusivité Web"],
    basePrice: 29.99
  }
};

const Index = () => {
  const [viewMode, setViewMode] = useState('home');
  const [recommendedProducts, setRecommendedProducts] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [queryImage, setQueryImage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);

  const searchRef = useRef(null);

  useEffect(() => {
    setIsLoadingProducts(true);
    const timer = setTimeout(() => {
      try { setRecommendedProducts(getRandomProducts(8)); } catch (e) { setRecommendedProducts([]); }
      setIsLoadingProducts(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSearch = () => {
    searchRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBack = () => {
    setViewMode('home');
    setSearchResults([]);
    setQueryImage('');
    setSearchQuery('');
  };

  const handleTextSearch = (query) => {
    setSearchQuery(query);
    setQueryImage('');
    setViewMode('searching');

    setTimeout(() => {
      const results = searchProductsByText(query);
      setSearchResults(results);
      setViewMode('results');
    }, 500);
  };

  const handleImageSearch = useCallback(async (file) => {
    setViewMode('searching');
    
    const reader = new FileReader();
    reader.onloadend = () => setQueryImage(reader.result);
    reader.readAsDataURL(file);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post('http://127.0.0.1:5000/api/search', formData);

      const realResults = response.data.results.map((item, index) => {
        return {
          id: `api-result-${index}`,
          name: item.name,
          price: item.price,
          image: item.image_path,
          category: item.category,
          rating: item.rating,
          reviews: item.reviews,
          similarity: item.similarity
        };
      });

      setSearchResults(realResults);

    } catch (error) {
      console.error("Erreur Backend :", error);
      await new Promise(resolve => setTimeout(resolve, 1500));
      try { setSearchResults(searchProductsBySimilarity(getRandomProducts(6))); } catch(e) { setSearchResults([]); }
    }
    
    setViewMode('results');
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors">
      <Navbar onImageSearchClick={scrollToSearch} onTextSearch={handleTextSearch} />

      <main className="container mx-auto px-4 py-8">
        {viewMode === 'home' && (
          <>
            <HeroSection />
            <div ref={searchRef} className="mb-16 scroll-mt-24">
              <ImageSearch onSearch={handleImageSearch} />
            </div>
            <ProductGrid
              products={recommendedProducts}
              isLoading={isLoadingProducts}
              title="Produits Recommandés"
              subtitle="Découvrez notre sélection du jour"
            />
          </>
        )}

        {viewMode === 'searching' && (
          <div className="flex justify-center items-center min-h-[50vh]">
            <Loader text={queryImage ? "Analyse de l'image et identification des produits..." : "Recherche en cours..."} />
          </div>
        )}

        {viewMode === 'results' && (
          <SearchResults
            products={searchResults}
            queryImage={queryImage}
            searchQuery={searchQuery}
            onBack={handleBack}
          />
        )}
      </main>

      <footer className="border-t border-border mt-16 bg-card">
        <div className="container mx-auto px-4 py-8 text-center text-muted-foreground">
          <p>© 2025 VisioShop E-Commerce.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;