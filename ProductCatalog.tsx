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
                            aria-pressed={isSelected}
                            className={`flex min-h-[58px] cursor-pointer flex-col items-start justify-center rounded-md border px-4 py-2.5 text-left transition-colors duration-150 ${
                              isSelected
                                ? 'border-[#1F5E3B] bg-[#E9F3EC] text-[#18201B]'
                                : 'border-[#E0DBD0] bg-white text-[#505852] hover:border-[#C9C3B5]'
                            }`}
                          >
                            <span className="text-xs text-[#505852]">
                              {variant.label} · {variant.sublabel}
                            </span>
                            <span className="tabular-nums mt-0.5 text-base font-semibold text-[#18201B]">
                              {variant.priceDisplay}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Quantity & Add CTA */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 pt-1">
                    <div
                      className="inline-flex h-11 items-center rounded-md border border-[#E0DBD0] bg-white"
                      role="group"
                      aria-label={`${product.name} 数量选择`}
                    >
                      <button
                        type="button"
                        onClick={() => handleStepQuantity(product.id, -1)}
                        disabled={qty <= 1}
                        className="flex h-full w-10 cursor-pointer items-center justify-center text-[#18201B] transition-colors hover:bg-[#EEEAE0] disabled:cursor-not-allowed disabled:opacity-40"
                        aria-label="减少数量"
                      >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <span className="tabular-nums min-w-[2.5rem] text-center text-sm font-semibold text-[#18201B]">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleStepQuantity(product.id, 1)}
                        className="flex h-full w-10 cursor-pointer items-center justify-center text-[#18201B] transition-colors hover:bg-[#EEEAE0]"
                        aria-label="增加数量"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAdd(product)}
                      className={`inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 ${
                        isJustAdded
                          ? 'bg-[#17472C]'
                          : 'bg-[#1F5E3B] hover:bg-[#17472C]'
                      }`}
                    >
                      {isJustAdded ? (
                        <>
                          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>已加入清单</span>
                        </>
                      ) : (
                        <span>
                          加入清单（{activeVariant.label} × {qty}）
                        </span>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Clean tabular price overview */}
        <div className="mt-14 rounded-xl border border-[#E0DBD0] bg-white/85 p-6 backdrop-blur-sm sm:p-8">
          <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-lg font-semibold text-[#18201B]">
              零售与批发价格一览
            </h3>
            <p className="text-xs text-[#666E68]">
              最新零售与整箱价格请直接咨询 WhatsApp 0103798440
            </p>
          </div>

          <div className="overflow-x-auto border-t border-[#E0DBD0]">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#E0DBD0] text-xs font-medium text-[#505852]">
                  <th className="py-3.5 pr-4">商品名称</th>
                  <th className="px-4 py-3.5">规格</th>
                  <th className="px-4 py-3.5">参考价格</th>
                  <th className="py-3.5 pl-4 text-right">快捷加入</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0DBD0]">
                {PRODUCTS.flatMap((product) =>
                  (['pack', 'carton'] as PackUnit[]).map((unitKey) => {
                    const variant = product.variants[unitKey];
                    const rowKey = `${product.id}-${unitKey}`;
                    const added = justAddedKey === rowKey;
                    return (
                      <tr
                        key={rowKey}
                        className="transition-colors hover:bg-[#F6F3EB]/80"
                      >
                        <td className="py-4 pr-4 font-medium text-[#18201B]">
                          {product.name}{' '}
                          <span className="font-normal text-[#505852]">
                            {product.subtitle}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-[#505852]">
                          {variant.label}（{variant.sublabel}）
                        </td>
                        <td className="tabular-nums px-4 py-4 font-semibold text-[#18201B]">
                          {variant.priceDisplay}
                        </td>
                        <td className="py-4 pl-4 text-right">
                          <button
                            type="button"
                            onClick={() => handleAdd(product, unitKey, 1)}
                            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md border border-[#C9C3B5] bg-white px-3.5 py-1.5 text-xs font-medium text-[#18201B] transition-colors hover:border-[#1F5E3B] hover:text-[#1F5E3B]"
                          >
                            {added ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-[#1F5E3B]" aria-hidden="true" />
                                <span>已添加</span>
                              </>
                            ) : (
                              <>
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>加 1 {variant.label.replace('一', '')}</span>
                              </>
                            )}
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
