/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Chat } from './components/Chat';
import { ProductCatalog } from './components/ProductCatalog';
import { Cart } from './components/Cart';
import { Product, CartItem } from './types';
import { initialProducts } from './data/products';

export default function App() {
  const [view, setView] = useState<{ type: 'chat' | 'catalog' | 'cart'; category?: string }>({ type: 'chat' });
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product, quantity: number, isSubscription: boolean = false) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id && item.isSubscription === isSubscription);
      if (existing) {
        return prev.map(item => 
          (item.product.id === product.id && item.isSubscription === isSubscription)
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity, isSubscription }];
    });
  };

  const removeFromCart = (id: string, isSubscription?: boolean) => {
    setCart(prev => prev.filter(item => !(item.product.id === id && item.isSubscription === isSubscription)));
  };

  const updateQuantity = (id: string, quantity: number, isSubscription?: boolean) => {
    setCart(prev => prev.map(item => 
      (item.product.id === id && item.isSubscription === isSubscription)
        ? { ...item, quantity }
        : item
    ));
  };

  const addProduct = (newProduct: Product) => {
    setProducts(prev => [...prev, newProduct]);
  };

  const editProduct = (updatedProduct: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  return (
    <div className="flex h-screen w-full bg-[#F5F2ED] text-[#2D1B0E] font-sans overflow-hidden">
      <Sidebar 
        onViewChange={(type, category) => setView({ type, category })} 
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
      />
      {view.type === 'chat' && <Chat />}
      {view.type === 'catalog' && (
        <ProductCatalog 
          category={view.category!} 
          products={products}
          onAddToCart={addToCart}
          onAddProduct={addProduct}
          onEditProduct={editProduct}
        />
      )}
      {view.type === 'cart' && (
        <Cart 
          items={cart} 
          onRemove={removeFromCart} 
          onUpdateQuantity={updateQuantity} 
        />
      )}
    </div>
  );
}
