import React from 'react';
// Assure-toi d'avoir installé lucide-react : npm install lucide-react
import { Camera, Sparkles, Zap, Shield } from 'lucide-react';

const HeroSection = () => {
  return (
    <div className="relative overflow-hidden gradient-hero rounded-3xl p-8 sm:p-12 mb-12">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      
      <div className="relative z-10 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
          <Sparkles className="w-4 h-4" />
          Recherche intelligente par image
        </div>
        
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
          Trouvez n'importe quel produit
          <br />
          <span className="bg-gradient-to-r from-primary to-orange-400 bg-clip-text text-transparent">
            avec une simple photo
          </span>
        </h1>
        
        <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
          Notre technologie CBIR analyse vos images et trouve instantanément 
          les produits les plus similaires parmi notre catalogue.
        </p>
        
        {/* Features */}
        <div className="flex flex-wrap justify-center gap-6 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Zap className="w-4 h-4 text-primary" />
            </div>
            <span>Résultats instantanés</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Camera className="w-4 h-4 text-primary" />
            </div>
            <span>IA de pointe</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Shield className="w-4 h-4 text-primary" />
            </div>
            <span>100% Gratuit</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;