import React from 'react';
import { ArrowLeft, Image as ImageIcon, Search } from 'lucide-react';
import ProductGrid from './ProductGrid';

const SearchResults = ({
  products = [],
  queryImage,
  searchQuery,
  isLoading,
  onBack
}) => {
  const isTextSearch = searchQuery && !queryImage;

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">

          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-foreground bg-card border border-border rounded-lg hover:bg-muted transition-colors shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour
          </button>

          {queryImage && (
            <div className="flex items-center gap-3 px-4 py-2 bg-muted rounded-xl border border-border">
              <img
                src={queryImage}
                alt="Image recherchée"
                className="w-12 h-12 object-cover rounded-lg shadow-sm"
              />
              <div>
                <p className="text-sm font-medium text-foreground">Recherche par image</p>
                <p className="text-xs text-muted-foreground">
                  {products.length} produits trouvés
                </p>
              </div>
            </div>
          )}

          {isTextSearch && (
            <div className="flex items-center gap-3 px-4 py-2 bg-muted rounded-xl border border-border">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Search className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Recherche : "{searchQuery}"</p>
                <p className="text-xs text-muted-foreground">
                  {products.length} produits trouvés
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {!isLoading && products.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-muted border border-border flex items-center justify-center">
            {isTextSearch ? (
              <Search className="w-10 h-10 text-muted-foreground" />
            ) : (
              <ImageIcon className="w-10 h-10 text-muted-foreground" />
            )}
          </div>
          <h3 className="text-lg font-semibold mb-2 text-foreground">Aucun résultat</h3>
          <p className="text-muted-foreground">
            {isTextSearch
              ? `Aucun produit trouvé pour "${searchQuery}". Essayez avec d'autres mots-clés.`
              : "Nous n'avons trouvé aucun produit similaire. Essayez une autre image."
            }
          </p>
        </div>
      ) : (
        <ProductGrid
          products={products}
          isLoading={isLoading}
          title={isTextSearch ? `Résultats pour "${searchQuery}"` : "Produits Similaires"}
          subtitle={isTextSearch
            ? `${products.length} produit${products.length > 1 ? 's' : ''} correspondant à votre recherche`
            : "Voici les articles les plus ressemblants trouvés par notre IA"
          }
        />
      )}
    </div>
  );
};

export default SearchResults;