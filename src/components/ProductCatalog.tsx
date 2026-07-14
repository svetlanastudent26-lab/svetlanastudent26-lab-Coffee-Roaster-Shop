import { Plus } from 'lucide-react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';

interface ProductCatalogProps {
  category: string;
  products: Product[];
  onAddToCart: (product: Product, quantity: number, isSubscription?: boolean) => void;
  onAddProduct: (product: Product) => void;
  onEditProduct: (product: Product) => void;
}

export const ProductCatalog = ({ category, products, onAddToCart, onAddProduct, onEditProduct }: ProductCatalogProps) => {
  const filteredProducts = products.filter((p) => p.category === category);

  const checkAdmin = () => {
    const password = prompt('Введите пароль администратора');
    if (password !== 'kofe2026') {
      alert('Неверный пароль');
      return false;
    }
    return true;
  };

  const handleEdit = (product: Product) => {
    if (!checkAdmin()) return;
    const newTitle = prompt('Введите новое название', product.title);
    const newDescription = prompt('Введите новое описание', product.description);
    const newPrice = prompt('Введите новую цену', product.price.toString());
    
    if (newTitle && newDescription && newPrice) {
      onEditProduct({
        ...product,
        title: newTitle,
        description: newDescription,
        price: parseInt(newPrice) || product.price
      });
    }
  };

  const handleAdd = () => {
    if (!checkAdmin()) return;
    const title = prompt('Название товара');
    if (!title) return;
    const description = prompt('Описание товара') || '';
    const price = parseInt(prompt('Цена') || '0');
    const image = prompt('URL изображения') || 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=300&auto=format&fit=crop';

    onAddProduct({
      id: Math.random().toString(36).substr(2, 9),
      category: category as any,
      title,
      description,
      price,
      image
    });
  };

  return (
    <div className="flex-1 p-10 overflow-y-auto bg-[#F5F2ED]">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-serif font-bold text-[#3D2B1F]">{category}</h2>
        <button 
          onClick={handleAdd}
          className="flex items-center gap-2 px-4 py-2 bg-[#3D2B1F] text-white rounded-xl text-xs font-bold hover:bg-[#523A2A] transition-all"
        >
          <Plus size={16} />
          Добавить товар
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((p) => (
          <ProductCard 
            key={p.id} 
            product={p} 
            onEdit={handleEdit} 
            onAddToCart={onAddToCart}
          />
        ))}
        {filteredProducts.length === 0 && (
          <div className="col-span-full py-20 text-center text-[#8C7B6C]">
            В этой категории пока нет товаров.
          </div>
        )}
      </div>
    </div>
  );
};
