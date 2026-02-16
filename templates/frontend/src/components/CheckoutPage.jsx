import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { CreditCard, MapPin, CheckCircle, ArrowLeft, Truck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const CheckoutPage = () => {
  const { cartItems, cartTotal, clearCart } = useCart(); // Ajoute clearCart dans ton Context si pas fait
  const navigate = useNavigate();
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: ''
  });
  const [formError, setFormError] = useState('');

  // Simulation du paiement
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    // Validation simple
    if (!form.firstName || !form.lastName || !form.address || !form.city || !form.postalCode || !form.cardNumber || !form.cardExpiry || !form.cardCvc) {
      setFormError('Veuillez remplir tous les champs obligatoires.');
      return;
    }
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      clearCart();
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-md w-full animate-in zoom-in duration-300">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Commande confirmée !</h2>
          <p className="text-gray-500 mb-8">Merci pour votre achat. Vous recevrez un email de confirmation dans quelques instants.</p>
          <button 
            onClick={() => navigate('/')}
            className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors"
          >
            Retourner à la boutique
          </button>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold mb-4">Votre panier est vide</h2>
        <Link to="/" className="text-blue-600 hover:underline">Retourner aux achats</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-md mx-auto">
        <button onClick={() => navigate(-1)} className="flex items-center text-muted-foreground hover:text-foreground mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Retour
        </button>
        <h1 className="text-2xl font-bold mb-8 text-foreground text-center">Finaliser la commande</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 1. Livraison */}
          <div className="bg-card p-6 rounded-2xl shadow-card border border-border">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-50 rounded-lg text-blue-600"><MapPin className="w-5 h-5" /></div>
              <h2 className="text-xl font-bold">Adresse de livraison</h2>
            </div>
            <div className="grid grid-cols-1 gap-4">
              <input name="firstName" value={form.firstName} onChange={handleChange} type="text" placeholder="Prénom" className="w-full p-3 bg-muted border border-input rounded-lg focus:outline-none focus:border-blue-500 transition-colors" required />
              <input name="lastName" value={form.lastName} onChange={handleChange} type="text" placeholder="Nom" className="w-full p-3 bg-muted border border-input rounded-lg focus:outline-none focus:border-blue-500 transition-colors" required />
              <input name="address" value={form.address} onChange={handleChange} type="text" placeholder="Adresse" className="w-full p-3 bg-muted border border-input rounded-lg focus:outline-none focus:border-blue-500 transition-colors" required />
              <input name="city" value={form.city} onChange={handleChange} type="text" placeholder="Ville" className="w-full p-3 bg-muted border border-input rounded-lg focus:outline-none focus:border-blue-500 transition-colors" required />
              <input name="postalCode" value={form.postalCode} onChange={handleChange} type="text" placeholder="Code Postal" className="w-full p-3 bg-muted border border-input rounded-lg focus:outline-none focus:border-blue-500 transition-colors" required />
            </div>
          </div>
          {/* 2. Paiement */}
          <div className="bg-card p-6 rounded-2xl shadow-card border border-border">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-purple-50 rounded-lg text-purple-600"><CreditCard className="w-5 h-5" /></div>
              <h2 className="text-xl font-bold">Paiement sécurisé</h2>
            </div>
            <div className="space-y-4">
              <div className="relative">
                <input name="cardNumber" value={form.cardNumber} onChange={handleChange} type="text" placeholder="Numéro de carte" className="w-full p-3 pl-12 bg-muted border border-input rounded-lg focus:outline-none focus:border-blue-500 transition-colors" required />
                <CreditCard className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input name="cardExpiry" value={form.cardExpiry} onChange={handleChange} type="text" placeholder="MM / AA" className="w-full p-3 bg-muted border border-input rounded-lg focus:outline-none focus:border-blue-500 transition-colors" required />
                <input name="cardCvc" value={form.cardCvc} onChange={handleChange} type="text" placeholder="CVC" className="w-full p-3 bg-muted border border-input rounded-lg focus:outline-none focus:border-blue-500 transition-colors" required />
              </div>
            </div>
          </div>
          {formError && <div className="text-red-600 font-medium text-sm text-center">{formError}</div>}
          <div className="bg-card p-4 rounded-2xl shadow-card border border-border flex flex-col gap-2">
            <div className="flex justify-between text-muted-foreground text-sm">
              <span>Sous-total</span>
              <span>{cartTotal.toLocaleString()} DH</span>
            </div>
            <div className="flex justify-between text-muted-foreground text-sm">
              <span>Livraison</span>
              <span className="text-green-600 font-medium">Gratuite</span>
            </div>
            <div className="flex justify-between text-lg font-bold text-foreground pt-2 border-t border-border mt-2">
              <span>Total</span>
              <span>{cartTotal.toLocaleString()} DH</span>
            </div>
          </div>
          <button
            type="submit"
            disabled={isProcessing}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-orange-500 text-white font-bold rounded-xl hover:from-blue-700 hover:to-orange-600 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-card"
          >
            {isProcessing ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Traitement...
              </>
            ) : (
              `Payer ${cartTotal.toLocaleString()} DH`
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;