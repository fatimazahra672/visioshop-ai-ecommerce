import React from 'react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

const Loader = ({ text = "Analyse en cours...", className }) => {
  return (
    <div className={cn("flex flex-col items-center justify-center py-16", className)}>
      <div className="relative w-24 h-24 mb-6">
        <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin" />
        <div
            className="absolute inset-2 rounded-full border-4 border-transparent border-t-orange-400 animate-spin"
            style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}
        />
        <div
            className="absolute inset-4 rounded-full border-4 border-transparent border-t-primary animate-spin"
            style={{ animationDuration: '2s' }}
        />

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-4 h-4 rounded-full gradient-primary shadow-glow animate-pulse" />
        </div>
      </div>

      <div className="text-center">
        <p className="font-medium text-lg">{text}</p>
        <p className="text-sm text-muted-foreground mt-1">
          Recherche de produits similaires...
        </p>
      </div>

      <div className="flex gap-1 mt-4">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full bg-primary animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
};

export default Loader;