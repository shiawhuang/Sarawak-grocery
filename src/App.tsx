
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { DeliveryCoverage } from './components/DeliveryCoverage';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { OrderSection } from './components/OrderSection';
import { ProductCatalog } from './components/ProductCatalog';
import {
  getProductById,
  type CartItem,
  type PackUnit,
} from './data/store';

const STORAGE_CART_KEY = 'sarawak_grocery_cart_v1';
const STORAGE_CITY_KEY = 'sarawak_grocery_city_v2';

function loadSavedCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        item &&
        typeof item.productId === 'string' &&
        (item.unit === 'pack' || item.unit === 'carton') &&
        typeof item.quantity === 'number' &&
        item.quantity > 0 &&
        Boolean(getProductById(item.productId))
    );
  } catch {
    return [];
  }
}

function loadSavedCity(): string {
  try {
    return localStorage.getItem(STORAGE_CITY_KEY) ?? '';
  } catch {
    return '';
  }
}

export default function App() {
  const [items, setItems] = useState<CartItem[]>(() => loadSavedCart());
  const [cityQuery, setCityQuery] = useState<string>(() => loadSavedCity());
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write errors
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CITY_KEY, cityQuery);
    } catch {
      // Ignore storage write errors
    }
  }, [cityQuery]);

  const handleAddToCart = (productId: string, unit: PackUnit, quantity: number) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === productId && item.unit === unit
      );
      if (existingIndex === -1) {
        return [...prev, { productId, unit, quantity }];
      }
      return prev.map((item, idx) =>
        idx === existingIndex
          ? { ...item, quantity: Math.min(99, item.quantity + quantity) }
          : item
      );
    });
  };

  const handleUpdateQuantity = (productId: string, unit: PackUnit, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.unit === unit
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, unit: PackUnit) => {
    setItems((prev) =>
      prev.filter((item) => !(item.productId === productId && item.unit === unit))
    );
  };

  const handleClearCart = () => {
    setItems([]);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F3EB] text-[#18201B]">
      <Header
        totalItems={totalItems}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        <Hero cityQuery={cityQuery} />
        <ProductCatalog onAddToCart={handleAddToCart} />
        <DeliveryCoverage
          cityQuery={cityQuery}
          onSelectCity={setCityQuery}
        />
        <OrderSection
          items={items}
          cityQuery={cityQuery}
          onChangeCity={setCityQuery}
          onOpenCart={() => setIsCartOpen(true)}
        />
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        items={items}
        cityQuery={cityQuery}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onChangeCity={setCityQuery}
      />
    </div>
  );
}
