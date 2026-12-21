import { useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import {
  STORE_INFO,
  buildOrderMessage,
  buildWhatsAppUrl,
  getProductById,
  type CartItem,
  type PackUnit,
} from '../data/store';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  cityQuery: string;
  onClose: () => void;
  onUpdateQuantity: (productId: string, unit: PackUnit, delta: number) => void;
  onRemoveItem: (productId: string, unit: PackUnit) => void;
  onClearCart: () => void;
  onChangeCity: (value: string) => void;
}

export function CartDrawer({
  isOpen,
  items,
  cityQuery,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onChangeCity,
}: CartDrawerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const message = buildOrderMessage({
    items,
    cityQuery,
  });
  const waUrl = buildWhatsAppUrl(message);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = message;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="购物清单"
    >
      <div
        className="fixed inset-0 bg-black/35 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF9F6] shadow-2xl">
        {/* Drawer header */}
        <div className="flex items-center justify-between border-b border-[#E4E1D9] bg-white px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-[#1A1D1B]">
              购物清单
            </h2>
            <p className="tabular-nums text-xs text-[#6E746F]">
              共 {totalCount} 件商品 · 价格以 WhatsApp 确认为准
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-[#555B56] transition-colors hover:bg-[#F2F0EA] hover:text-[#1A1D1B]"
            aria-label="关闭购物清单"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <p className="text-base font-medium text-[#1A1D1B]">
                您的购物清单还是空的
              </p>
              <p className="mt-2 max-w-[28ch] text-sm text-[#555B56]">
                先挑选 Maggi Kari 或 Sunlight Lime 800ml 的单件或整箱规格，再一键通过 WhatsApp 咨询价格与配送范围。
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 min-h-[40px] cursor-pointer rounded-md bg-[#1F5E3B] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#17472C]"
              >
                去选购商品
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <ul className="divide-y divide-[#E4E1D9] rounded-lg border border-[#E4E1D9] bg-white">
                {items.map((item) => {
                  const product = getProductById(item.productId);
                  if (!product) return null;
                  const variant = product.variants[item.unit];
                  return (
                    <li
                      key={`${item.productId}-${item.unit}`}
                      className="flex gap-4 p-4"
                    >
                      <div
                        className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-md p-1.5 ${product.stageClass}`}
                      >
                        <img
                          src={product.imageUrl}
                          alt={product.imageAlt}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain mix-blend-multiply"
                        />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-[#1A1D1B]">
                              {product.name}
                            </p>
                            <p className="text-xs text-[#555B56]">
                              {product.subtitle} · {variant.label}（{variant.priceDisplay}）
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.productId, item.unit)}
                            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded text-[#6E746F] transition-colors hover:bg-[#F2F0EA] hover:text-[#1A1D1B]"
                            aria-label={`移除 ${product.name} ${variant.label}`}
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex h-8 items-center rounded border border-[#E4E1D9]">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(item.productId, item.unit, -1)
                              }
                              className="flex h-full w-8 cursor-pointer items-center justify-center text-[#1A1D1B] hover:bg-[#F2F0EA]"
                              aria-label="减少数量"
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span className="tabular-nums min-w-[2rem] text-center text-xs font-semibold text-[#1A1D1B]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(item.productId, item.unit, 1)
                              }
                              className="flex h-full w-8 cursor-pointer items-center justify-center text-[#1A1D1B] hover:bg-[#F2F0EA]"
                              aria-label="增加数量"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                          <span className="tabular-nums text-xs font-medium text-[#555B56]">
                            × {item.quantity}
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div>
                <label
                  htmlFor="drawer-city"
                  className="block text-xs font-medium text-[#555B56]"
                >
                  所在城市 / 地区（选填）
                </label>
                <input
                  id="drawer-city"
                  type="text"
                  value={cityQuery}
                  onChange={(e) => onChangeCity(e.target.value)}
                  placeholder="填写您的城市以询问是否配送"
                  className="mt-1.5 h-10 w-full rounded-md border border-[#E4E1D9] bg-white px-3 text-sm text-[#1A1D1B] placeholder:text-[#6E746F]/70 focus:border-[#1F5E3B] focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={onClearCart}
                className="cursor-pointer text-xs font-medium text-[#6E746F] underline underline-offset-4 hover:text-[#1A1D1B]"
              >
                清空购物清单
              </button>
            </div>
          )}
        </div>

        {/* Drawer footer */}
        <div className="border-t border-[#E4E1D9] bg-white px-6 py-5">
          <div className="mb-4 flex items-baseline justify-between text-sm">
            <span className="text-[#555B56]">报价方式</span>
            <span className="font-semibold text-[#1A1D1B]">
              价格咨询 WhatsApp
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#1F5E3B] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#17472C]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">
                发送至 WhatsApp {STORE_INFO.whatsappRaw}
              </span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#CFCBC0] bg-white px-4 py-2 text-sm font-medium text-[#1A1D1B] transition-colors hover:bg-[#F2F0EA]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#1F5E3B]" aria-hidden="true" />
                  <span>已复制清单文字</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>复制清单文字</span>
                </>
              )}
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
