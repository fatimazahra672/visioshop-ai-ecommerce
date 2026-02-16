export const mockProducts = [
  {
    id: '1',
    name: 'Casque Audio Sans Fil Premium',
    price: 149.99,
    originalPrice: 199.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    category: 'Électronique',
    rating: 4.8,
    reviews: 2456
  },
  {
    id: '2',
    name: 'Montre Connectée Sport',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    category: 'Accessoires',
    rating: 4.6,
    reviews: 1823
  },
  {
    id: '3',
    name: 'Sac à Dos Urbain',
    price: 79.99,
    originalPrice: 99.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
    category: 'Mode',
    rating: 4.5,
    reviews: 987
  },
  {
    id: '4',
    name: 'Sneakers Running Pro',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    category: 'Chaussures',
    rating: 4.9,
    reviews: 3421
  },
  {
    id: '5',
    name: 'Appareil Photo Mirrorless',
    price: 899.99,
    originalPrice: 1099.99,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop',
    category: 'Électronique',
    rating: 4.7,
    reviews: 654
  },
  {
    id: '6',
    name: 'Lunettes de Soleil Designer',
    price: 189.99,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop',
    category: 'Accessoires',
    rating: 4.4,
    reviews: 1245
  },
  {
    id: '7',
    name: 'Enceinte Bluetooth Portable',
    price: 59.99,
    originalPrice: 79.99,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
    category: 'Électronique',
    rating: 4.3,
    reviews: 2134
  },
  {
    id: '8',
    name: 'Veste Cuir Premium',
    price: 349.99,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop',
    category: 'Mode',
    rating: 4.8,
    reviews: 876
  },
  {
    id: '9',
    name: 'Tablette Graphique Pro',
    price: 449.99,
    originalPrice: 549.99,
    image: 'https://images.unsplash.com/photo-1585792180666-f7347c490ee2?w=400&h=400&fit=crop',
    category: 'Électronique',
    rating: 4.6,
    reviews: 432
  },
  {
    id: '10',
    name: 'Parfum Luxe Collection',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=400&fit=crop',
    category: 'Beauté',
    rating: 4.9,
    reviews: 1567
  },
  {
    id: '11',
    name: 'Clavier Mécanique RGB',
    price: 159.99,
    originalPrice: 189.99,
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400&h=400&fit=crop',
    category: 'Électronique',
    rating: 4.7,
    reviews: 2890
  },
  {
    id: '12',
    name: 'Bouteille Isotherme Design',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop',
    category: 'Maison',
    rating: 4.5,
    reviews: 1234
  },
  {
    id: '13',
    name: 'Casque Gaming RGB Pro',
    price: 89.99,
    originalPrice: 119.99,
    image: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=400&h=400&fit=crop',
    category: 'Électronique',
    rating: 4.7,
    reviews: 1876
  },
  {
    id: '14',
    name: 'Écouteurs Sans Fil AirPods',
    price: 179.99,
    image: 'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=400&h=400&fit=crop',
    category: 'Électronique',
    rating: 4.9,
    reviews: 3245
  },
  {
    id: '15',
    name: 'Casque Studio Professionnel',
    price: 249.99,
    originalPrice: 299.99,
    image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop',
    category: 'Électronique',
    rating: 4.8,
    reviews: 987
  },
  {
    id: '16',
    name: 'Écouteurs Sport Bluetooth',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop',
    category: 'Électronique',
    rating: 4.5,
    reviews: 1543
  },
  {
    id: '17',
    name: 'Barre de Son Home Cinéma',
    price: 299.99,
    originalPrice: 399.99,
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400&h=400&fit=crop',
    category: 'Électronique',
    rating: 4.6,
    reviews: 876
  },
  {
    id: '18',
    name: 'Casque Réduction Bruit Active',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&h=400&fit=crop',
    category: 'Électronique',
    rating: 4.9,
    reviews: 2134
  }
];

export const getRandomProducts = (count) => {
  const shuffled = [...mockProducts].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

export const searchProductsBySimilarity = (products) => {
  return products.map(p => ({
    ...p,
    similarity: Math.round(70 + Math.random() * 30)
  })).sort((a, b) => (b.similarity || 0) - (a.similarity || 0));
};

const removeAccents = (str) => {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
};

const KEYWORDS_MAP = {
  'casque': ['casque', 'audio', 'ecouteur', 'son', 'musique', 'enceinte', 'bluetooth', 'gaming', 'studio', 'bruit', 'barre'],
  'audio': ['casque', 'audio', 'ecouteur', 'son', 'musique', 'enceinte', 'bluetooth', 'gaming', 'studio', 'bruit', 'barre'],
  'son': ['casque', 'audio', 'ecouteur', 'son', 'musique', 'enceinte', 'bluetooth', 'gaming', 'studio', 'bruit', 'barre'],
  'musique': ['casque', 'audio', 'ecouteur', 'son', 'musique', 'enceinte', 'bluetooth', 'gaming', 'studio', 'bruit', 'barre'],
  'ecouteur': ['casque', 'audio', 'ecouteur', 'son', 'musique', 'enceinte', 'bluetooth', 'gaming', 'studio', 'bruit', 'barre'],
  'enceinte': ['casque', 'audio', 'ecouteur', 'son', 'musique', 'enceinte', 'bluetooth', 'gaming', 'studio', 'bruit', 'barre'],
  'bluetooth': ['casque', 'audio', 'ecouteur', 'son', 'musique', 'enceinte', 'bluetooth', 'gaming', 'studio', 'bruit', 'barre'],
  'gaming': ['casque', 'audio', 'ecouteur', 'son', 'musique', 'enceinte', 'bluetooth', 'gaming', 'studio', 'bruit', 'barre'],
  'studio': ['casque', 'audio', 'ecouteur', 'son', 'musique', 'enceinte', 'bluetooth', 'gaming', 'studio', 'bruit', 'barre'],
  'bruit': ['casque', 'audio', 'ecouteur', 'son', 'musique', 'enceinte', 'bluetooth', 'gaming', 'studio', 'bruit', 'barre'],
  'barre': ['casque', 'audio', 'ecouteur', 'son', 'musique', 'enceinte', 'bluetooth', 'gaming', 'studio', 'bruit', 'barre'],

  'montre': ['montre', 'connectee', 'smartwatch', 'fitness'],
  'smartwatch': ['montre', 'connectee', 'smartwatch', 'fitness'],
  'connectee': ['montre', 'connectee', 'smartwatch', 'fitness'],
  'fitness': ['montre', 'connectee', 'smartwatch', 'fitness'],

  'sac': ['sac', 'dos', 'bagage', 'voyage', 'urbain'],
  'dos': ['sac', 'dos', 'bagage', 'voyage', 'urbain'],
  'bagage': ['sac', 'dos', 'bagage', 'voyage', 'urbain'],

  'chaussure': ['chaussure', 'sneakers', 'basket', 'running'],
  'sneakers': ['chaussure', 'sneakers', 'basket', 'running'],
  'basket': ['chaussure', 'sneakers', 'basket', 'running'],
  'running': ['chaussure', 'sneakers', 'basket', 'running'],

  'photo': ['photo', 'appareil', 'camera', 'mirrorless', 'reflex'],
  'appareil': ['photo', 'appareil', 'camera', 'mirrorless', 'reflex'],
  'camera': ['photo', 'appareil', 'camera', 'mirrorless', 'reflex'],

  'lunettes': ['lunettes', 'soleil', 'vue', 'designer', 'accessoire'],
  'soleil': ['lunettes', 'soleil', 'vue', 'designer', 'accessoire'],

  'veste': ['veste', 'cuir', 'manteau', 'blouson', 'mode', 'vetement'],
  'cuir': ['veste', 'cuir', 'manteau', 'blouson', 'mode', 'vetement'],
  'vetement': ['veste', 'cuir', 'manteau', 'blouson', 'mode', 'vetement'],

  'tablette': ['tablette', 'graphique', 'dessin', 'numerique', 'pro'],
  'graphique': ['tablette', 'graphique', 'dessin', 'numerique', 'pro'],
  'dessin': ['tablette', 'graphique', 'dessin', 'numerique', 'pro'],

  'parfum': ['parfum', 'fragrance', 'senteur', 'luxe', 'beaute'],
  'beaute': ['parfum', 'fragrance', 'senteur', 'luxe', 'beaute'],

  'clavier': ['clavier', 'mecanique', 'rgb', 'ordinateur'],
  'mecanique': ['clavier', 'mecanique', 'rgb', 'ordinateur'],
  'rgb': ['clavier', 'mecanique', 'rgb', 'ordinateur'],

  'bouteille': ['bouteille', 'isotherme', 'gourde', 'thermos', 'maison'],
  'isotherme': ['bouteille', 'isotherme', 'gourde', 'thermos', 'maison'],
  'gourde': ['bouteille', 'isotherme', 'gourde', 'thermos', 'maison']
};

const getRelatedKeywords = (searchTerm) => {
  const normalized = removeAccents(searchTerm.toLowerCase().trim());

  if (KEYWORDS_MAP[normalized]) {
    return KEYWORDS_MAP[normalized];
  }

  for (const [key, keywords] of Object.entries(KEYWORDS_MAP)) {
    const keyNormalized = removeAccents(key);
    if (keyNormalized === normalized) {
      return keywords;
    }
  }

  return null;
};

export const searchProductsByText = (query) => {
  if (!query || query.trim() === '') {
    return [];
  }

  const searchTerm = removeAccents(query.toLowerCase().trim());
  const relatedKeywords = getRelatedKeywords(searchTerm);

  const results = mockProducts.filter(product => {
    const nameNormalized = removeAccents(product.name.toLowerCase());
    const categoryNormalized = removeAccents(product.category.toLowerCase());

    const directNameMatch = nameNormalized.includes(searchTerm);
    const directCategoryMatch = categoryNormalized.includes(searchTerm);

    if (directNameMatch || directCategoryMatch) {
      return true;
    }

    if (relatedKeywords) {
      const keywordMatch = relatedKeywords.some(keyword =>
        nameNormalized.includes(keyword)
      );
      return keywordMatch;
    }

    return false;
  });

  const uniqueResults = Array.from(new Map(results.map(item => [item.id, item])).values());

  return uniqueResults;
};