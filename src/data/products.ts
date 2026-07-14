import { Product } from '../types';

export const initialProducts: Product[] = [
  {
    id: '1',
    category: 'Моносорта',
    title: 'Эфиопия Йиргачефф',
    description: 'Цветочный аромат, ноты бергамота и цитрусовых.',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: '2',
    category: 'Моносорта',
    title: 'Бразилия Сантос',
    description: 'Классический вкус с нотами орехов и шоколада.',
    price: 900,
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: '3',
    category: 'Бленды',
    title: 'Фирменная смесь №1',
    description: 'Сбалансированный бленд для эспрессо.',
    price: 1000,
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d16?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: '4',
    category: 'Оборудование',
    title: 'Воронка V60',
    description: 'Керамическая воронка для пуровера.',
    price: 2500,
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: '5',
    category: 'Аксессуары',
    title: 'Фильтры бумажные',
    description: 'Набор из 100 фильтров для V60.',
    price: 500,
    image: 'https://images.unsplash.com/photo-1512568400610-62da2058e0a6?q=80&w=300&auto=format&fit=crop',
  }
];
