export interface Product {
  id: string;
  category: 'Моносорта' | 'Бленды' | 'Оборудование' | 'Аксессуары';
  title: string;
  description: string;
  price: number;
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  isSubscription?: boolean;
}
