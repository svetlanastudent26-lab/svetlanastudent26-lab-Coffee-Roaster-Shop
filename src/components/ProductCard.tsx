import React, { useState } from 'react';
import { Product } from '../types';

export interface ProductCardProps {
  product: Product;
  onEdit: (product: Product) => void;
  onAddToCart: (product: Product, quantity: number, isSubscription?: boolean) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onEdit, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleAddToCart = () => {
    onAddToCart(product, quantity, false);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleSubscribe = () => {
    onAddToCart(product, 1, true);
    setIsSubscribed(true);
    setTimeout(() => setIsSubscribed(false), 2000);
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-[#E6E0D5] flex flex-col group hover:shadow-lg transition-shadow">
      <div className="h-48 rounded-xl overflow-hidden mb-4">
        <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
      </div>
      <h3 className="text-lg font-semibold text-[#3D2B1F] mb-1">{product.title}</h3>
      <p className="text-sm text-[#8C7B6C] mb-4 flex-1">{product.description}</p>
      <div className="flex items-center justify-between mt-auto">
        <span className="font-bold text-[#3D2B1F]">{product.price} ₽</span>
        <div className="flex items-center gap-2">
            <input 
              type="number" 
              min="1" 
              value={quantity} 
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              className="w-12 p-2 border border-[#E6E0D5] rounded-lg text-sm"
            />
          <button 
            onClick={handleAddToCart}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              isAdded ? 'bg-green-600 text-white' : 'bg-[#A67B5B] text-white hover:bg-[#8C6445]'
            }`}
          >
            {isAdded ? 'Добавлено!' : 'В корзину'}
          </button>
        </div>
      </div>
      {(product.category === 'Моносорта' || product.category === 'Бленды') && (
        <button 
          onClick={handleSubscribe}
          className={`mt-3 w-full py-2 rounded-lg text-xs font-bold transition-all ${
            isSubscribed ? 'bg-green-600 text-white border-green-600' : 'bg-transparent border border-[#A67B5B] text-[#A67B5B] hover:bg-[#A67B5B] hover:text-white'
          }`}
        >
          {isSubscribed ? 'Подписка оформлена!' : 'Оформить подписку'}
        </button>
      )}
      <button onClick={() => onEdit(product)} className="mt-2 text-xs text-[#A67B5B] underline opacity-50 hover:opacity-100">Редактировать</button>
    </div>
  );
};
