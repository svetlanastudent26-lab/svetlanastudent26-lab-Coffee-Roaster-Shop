import { useState } from 'react';
import { ShoppingBag, MessageSquare } from 'lucide-react';

export const Sidebar = ({ 
  onViewChange, 
  cartCount 
}: { 
  onViewChange: (view: 'chat' | 'catalog' | 'cart', category?: string) => void,
  cartCount: number
}) => {
  const [activeCategory, setActiveCategory] = useState('Моносорта');
  const [selectedInterval, setSelectedInterval] = useState('2');

  const categories = ['Моносорта', 'Бленды', 'Оборудование', 'Аксессуары'];

  const handleCategoryClick = (cat: string) => {
    setActiveCategory(cat);
    onViewChange('catalog', cat);
  };

  return (
    <aside className="w-80 flex-shrink-0 bg-white border-r border-[#E6E0D5] flex flex-col">
      <div className="p-8 pb-4 cursor-pointer" onClick={() => onViewChange('chat')}>
        <h1 className="text-2xl font-serif font-bold italic tracking-tight text-[#3D2B1F]">Roast & Soul</h1>
        <p className="text-[10px] uppercase tracking-[0.2em] opacity-60 mt-1">Свежеобжаренный кофе</p>
      </div>

      <nav className="flex-1 px-6 py-4 space-y-8 overflow-y-auto">
        <div className="space-y-2">
          <button 
            onClick={() => onViewChange('chat')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-[#F9F7F4] text-sm font-medium transition-colors"
          >
            <MessageSquare size={18} className="text-[#A67B5B]" />
            AI Ассистент
          </button>
          
          <button 
            onClick={() => onViewChange('cart')}
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-[#F9F7F4] text-sm font-medium transition-colors"
          >
            <div className="flex items-center gap-3">
              <ShoppingBag size={18} className="text-[#A67B5B]" />
              Корзина
            </div>
            {cartCount > 0 && (
              <span className="bg-[#A67B5B] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-[#8C7B6C] mb-4 px-4">Ассортимент</h3>
          <ul className="space-y-1">
            {categories.map((cat) => (
              <li key={cat}>
                <button 
                  onClick={() => handleCategoryClick(cat)}
                  className={`w-full flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                    activeCategory === cat && activeCategory !== 'chat'
                      ? 'bg-[#A67B5B]/5 text-[#A67B5B]'
                      : 'hover:bg-[#F9F7F4]'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full mr-3 ${activeCategory === cat ? 'bg-[#A67B5B]' : 'bg-[#D1C9BC]'}`}></span>
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-[#F9F7F4] rounded-2xl p-5 border border-[#E6E0D5]">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-[#8C7B6C] mb-3">Подписка</h3>
          <p className="text-[11px] leading-relaxed mb-4 opacity-70">Регулярная доставка свежих зерен прямо к вашему порогу.</p>
          <div className="grid grid-cols-3 gap-2 mb-4">
            {['2', '3', '4'].map((interval) => (
              <button 
                key={interval}
                onClick={() => setSelectedInterval(interval)}
                className={`py-2 text-[11px] font-bold rounded-lg transition-colors ${
                  selectedInterval === interval 
                    ? 'border border-[#A67B5B] bg-white text-[#A67B5B]' 
                    : 'border border-[#D1C9BC] bg-transparent text-gray-400'
                }`}
              >
                {interval} нед.
              </button>
            ))}
          </div>
          <button 
            onClick={() => onViewChange('catalog', 'Моносорта')}
            className="w-full py-3 bg-[#3D2B1F] text-white text-xs font-bold rounded-xl hover:bg-[#523A2A] transition-all uppercase tracking-widest"
          >
            Оформить
          </button>
        </div>
      </nav>
    </aside>
  );
};
