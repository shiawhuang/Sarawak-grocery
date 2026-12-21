import { useState } from 'react';
import { Check, Minus, Plus } from 'lucide-react';
import {
  PRODUCTS,
  type PackUnit,
  type ProductCategory,
  type StoreProduct,
} from '../data/store';
import { ResilientImage } from './ResilientImage';

interface ProductCatalogProps {
  onAddToCart: (productId: string, unit: PackUnit, quantity: number) => void;
}

const CATEGORY_TABS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: '全部商品' },
  { id: 'noodles', label: '快熟面' },
  { id: 'cleaning', label: '家居清洁' },
];

export function ProductCatalog({ onAddToCart }: ProductCatalogProps) {
  const [category, setCategory] = useState<ProductCategory>('all');
  const [selectedUnits, setSelectedUnits] = useState<Record<string, PackUnit>>({
    'maggi-kari': 'pack',
    'sunlight-lime': 'pack',
  });
  const [quantities, setQuantities] = useState<Record<string, number>>({
    'maggi-kari': 1,
    'sunlight-lime': 1,
  });
  const [justAddedKey, setJustAddedKey] = useState<string | null>(null);

  const visibleProducts =
    category === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === category);

  const handleSetUnit = (productId: string, unit: PackUnit) => {
    setSelectedUnits((prev) => ({ ...prev, [productId]: unit }));
  };

  const handleStepQuantity = (productId: string, delta: number) => {
    setQuantities((prev) => {
      const next = Math.max(1, Math.min(99, (prev[productId] ?? 1) + delta));
      return { ...prev, [productId]: next };
    });
  };

  const handleAdd = (product: StoreProduct, overrideUnit?: PackUnit, overrideQty?: number) => {
    const unit = overrideUnit ?? selectedUnits[product.id] ?? 'pack';
    const qty = overrideQty ?? quantities[product.id] ?? 1;
    onAddToCart(product.id, unit, qty);

    const feedbackKey = `${product.id}-${unit}`;
    setJustAddedKey(feedbackKey);
    window.setTimeout(() => {
      setJustAddedKey((curr) => (curr === feedbackKey ? null : curr));
    }, 1400);
  };

  return (
    <section
      id="products"
      className="bg-porcelain-weave border-b border-[#E0DBD0] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E0DBD0] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#505852]">
              本店主营 · 正版现货
            </p>
            <h2 className="font-display text-balance mt-2 text-2xl font-bold tracking-tight text-[#18201B] sm:text-3xl">
              精选日用商品
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#505852] sm:text-[15px]">
              支持单件零售与整箱批发两种规格，价格请咨询 WhatsApp 以获取当日最新报价。
            </p>
          </div>

          {/* Interactive filter segmented control */}
          <div
            role="tablist"
            aria-label="商品分类筛选"
            className="inline-flex shrink-0 self-start rounded-md bg-[#EAE6DA] p-1 md:self-auto"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  className={`min-h-[36px] cursor-pointer whitespace-nowrap rounded px-4 py-1.5 text-sm font-medium transition-colors duration-150 ${
                    active
                      ? 'bg-white text-[#18201B] shadow-sm'
                      : 'text-[#505852] hover:text-[#18201B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product cards grid */}
        <div
          className={`mt-10 grid grid-cols-1 gap-8 ${
            visibleProducts.length === 1 ? 'max-w-xl' : 'md:grid-cols-2'
          }`}
        >
          {visibleProducts.map((product) => {
            const activeUnit = selectedUnits[product.id] ?? 'pack';
            const qty = quantities[product.id] ?? 1;
            const activeVariant = product.variants[activeUnit];
            const isJustAdded = justAddedKey === `${product.id}-${activeUnit}`;

            return (
              <article
                key={product.id}
                id={`product-${product.id}`}
                className="flex flex-col overflow-hidden rounded-xl border border-[#E0DBD0] bg-white shadow-sm transition-transform duration-200 ease-out hover:-translate-y-0.5"
              >
                <div
                  className={`flex aspect-[4/3] w-full items-center justify-center p-6 sm:p-8 ${product.stageClass}`}
                >
                  <ResilientImage
                    src={product.imageUrl}
                    alt={product.imageAlt}
                    fallbackLabel={`${product.name} ${product.subtitle}`}
                    accentHex={product.accentHex}
                    className="h-full w-full object-contain mix-blend-multiply"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center gap-2 text-xs text-[#666E68]">
                    <span>{product.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {product.variants.pack.label} / {product.variants.carton.label}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>正版现货</span>
                  </div>

                  <div className="mt-2 flex items-baseline justify-between gap-4">
                    <h3 className="text-xl font-semibold tracking-tight text-[#18201B]">
                      {product.name}{' '}
                      <span className="font-normal text-[#505852]">
                        {product.subtitle}
                      </span>
                    </h3>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#505852]">
                    {product.description}
                  </p>

                  {/* Variant selector showing both pack & carton rates honestly */}
                  <div className="mt-6">
                    <p className="mb-2 text-xs font-medium text-[#505852]">
                      选择购买规格
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {(['pack', 'carton'] as PackUnit[]).map((unitKey) => {
                        const variant = product.variants[unitKey];
                        const isSelected = activeUnit === unitKey;
                        return (
                          <button
                            key={unitKey}
                            type="button"
                            onClick={() => handleSetUnit(product.id, unitKey)}
         
