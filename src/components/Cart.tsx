import { useState } from 'react';
import { CartItem } from '../types';
import { Trash2, ShoppingBag } from 'lucide-react';

interface CartProps {
  items: CartItem[];
  onRemove: (id: string, isSubscription?: boolean) => void;
  onUpdateQuantity: (id: string, quantity: number, isSubscription?: boolean) => void;
}

export const Cart = ({ items, onRemove, onUpdateQuantity }: CartProps) => {
  const [isOrdered, setIsOrdered] = useState(false);
  const total = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const handleCheckout = () => {
    setIsOrdered(true);
    // In a real app, we would send the order to the server here
  };

  if (isOrdered) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-10 text-[#2D1B0E]">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
          <ShoppingBag size={40} />
        </div>
        <h2 className="text-3xl font-serif font-bold mb-4">Заказ оформлен!</h2>
        <p className="text-[#8C7B6C] max-w-md text-center">
          Спасибо за ваш заказ. Мы свяжемся с вами в ближайшее время для уточнения деталей доставки.
        </p>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-8 px-8 py-3 bg-[#3D2B1F] text-white rounded-xl font-bold hover:bg-[#523A2A] transition-all"
        >
          Вернуться к покупкам
        </button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-10 text-[#8C7B6C]">
        <ShoppingBag size={64} className="mb-4 opacity-20" />
        <h2 className="text-2xl font-serif font-bold mb-2">Ваша корзина пуста</h2>
        <p>Загляните в каталог, чтобы выбрать лучший кофе.</p>
      </div>
    );
  }

  return (
    <div className="flex-1 p-10 overflow-y-auto bg-[#F5F2ED]">
      <h2 className="text-3xl font-serif font-bold text-[#3D2B1F] mb-8">Корзина</h2>
      
      <div className="max-w-3xl space-y-4">
        {items.map((item) => (
          <div key={`${item.product.id}-${item.isSubscription}`} className="bg-white p-6 rounded-2xl border border-[#E6E0D5] flex items-center gap-6">
            <img src={item.product.image} alt={item.product.title} className="w-24 h-24 rounded-xl object-cover" />
            
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-lg font-bold text-[#3D2B1F]">{item.product.title}</h3>
                {item.isSubscription && (
                  <span className="px-2 py-0.5 bg-[#A67B5B]/10 text-[#A67B5B] text-[10px] font-bold uppercase tracking-wider rounded">Подписка</span>
                )}
              </div>
              <p className="text-sm text-[#8C7B6C]">{item.product.price} ₽</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center border border-[#E6E0D5] rounded-lg">
                <button 
                  onClick={() => onUpdateQuantity(item.product.id, Math.max(1, item.quantity - 1), item.isSubscription)}
                  className="px-3 py-1 hover:bg-[#F5F2ED] transition-colors"
                >-</button>
                <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                <button 
                  onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1, item.isSubscription)}
                  className="px-3 py-1 hover:bg-[#F5F2ED] transition-colors"
                >+</button>
              </div>
              
              <button 
                onClick={() => onRemove(item.product.id, item.isSubscription)}
                className="p-2 text-[#8C7B6C] hover:text-red-500 transition-colors"
              >
                <Trash2 size={20} />
              </button>
            </div>
          </div>
        ))}

        <div className="mt-10 p-8 bg-white rounded-3xl border border-[#E6E0D5] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-sm text-[#8C7B6C] mb-1">Итого к оплате</p>
            <p className="text-3xl font-serif font-bold text-[#3D2B1F]">{total} ₽</p>
          </div>
          <button 
            onClick={handleCheckout}
            className="px-10 py-4 bg-[#3D2B1F] text-white rounded-2xl font-bold hover:bg-[#523A2A] transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-[#3D2B1F]/20"
          >
            Оформить заказ
          </button>
        </div>
      </div>
    </div>
  );
};
