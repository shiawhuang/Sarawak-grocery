import { useState } from 'react';
import { Check, Copy, MessageCircle } from 'lucide-react';
import {
  STORE_INFO,
  buildOrderMessage,
  buildWhatsAppUrl,
  type CartItem,
} from '../data/store';

interface OrderSectionProps {
  items: CartItem[];
  cityQuery: string;
  onChangeCity: (value: string) => void;
  onOpenCart: () => void;
}

const STEPS = [
  {
    num: '01.',
    title: '挑选商品与规格',
    desc: '选择 Maggi Kari（一包 / 一箱）或 Sunlight Lime 800ml（一瓶 / 一箱）。',
  },
  {
    num: '02.',
    title: '填写所在城市询问',
    desc: '输入您所在的砂捞越城市或地区，确认是否提供周边城市配送服务。',
  },
  {
    num: '03.',
    title: '价格咨询 WhatsApp 下单',
    desc: `一键发送清单至 ${STORE_INFO.whatsappRaw}，由店主回复最新价格与配送时间。`,
  },
];

export function OrderSection({
  items,
  cityQuery,
  onChangeCity,
  onOpenCart,
}: OrderSectionProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);

  const previewMessage = buildOrderMessage({
    items,
    cityQuery,
    customerName,
    customerPhone,
    note,
  });

  const waUrl = buildWhatsAppUrl(previewMessage);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = previewMessage;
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
    <section id="order" className="bg-linen-glow py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 3-Step editorial flow */}
        <div>
          <p className="text-xs font-medium tracking-wider text-[#555B56]">
            简单三步 · 快速订购
          </p>
          <h2 className="font-display text-balance mt-2 text-2xl font-bold tracking-tight text-[#1A1D1B] sm:text-3xl">
            订购与配送流程
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#E4E1D9] pt-8 md:grid-cols-3">
            {STEPS.map((step) => (
              <div key={step.num}>
                <p className="tabular-nums font-display text-xl font-bold text-[#1F5E3B]">
                  {step.num}
                </p>
                <h3 className="mt-2 text-base font-semibold text-[#1A1D1B]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#555B56]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact & WhatsApp order composer */}
        <div
          id="contact"
          className="mt-16 grid grid-cols-1 gap-10 border-t border-[#E4E1D9] pt-14 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wider text-[#555B56]">
              联络我们
            </p>
            <h2 className="font-display text-balance mt-2 text-2xl font-bold tracking-tight text-[#1A1D1B] sm:text-3xl">
              有兴趣欢迎 WhatsApp 咨询
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#555B56] sm:text-[15px]">
              无论是家庭自用零售，还是咖啡店、杂货店整箱批发，价格与是否可配送至您的地区，都欢迎直接发送讯息至我们的 WhatsApp 询问。
            </p>

            <div className="mt-7 space-y-4 border-t border-[#E4E1D9] pt-6 text-sm">
              <div>
                <p className="text-xs text-[#6E746F]">WhatsApp 专线</p>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums mt-1 inline-block text-xl font-semibold tracking-tight text-[#1F5E3B] underline-offset-4 hover:underline"
                >
                  {STORE_INFO.whatsappRaw}
                </a>
              </div>
              <div>
                <p className="text-xs text-[#6E746F]">配送范围</p>
                <p className="mt-1 text-sm leading-relaxed text-[#1A1D1B]">
                  周边城市配送服务，具体地点欢迎 WhatsApp 询问
                </p>
              </div>
              {items.length > 0 && (
                <div>
                  <button
                    type="button"
                    onClick={onOpenCart}
                    className="cursor-pointer text-sm font-medium text-[#1F5E3B] underline underline-offset-4 hover:text-[#17472C]"
                  >
                    查看已选购物清单（共 {items.reduce((sum, i) => sum + i.quantity, 0)} 件）
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[#E4E1D9] bg-white p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="order-name"
                    className="block text-xs font-medium text-[#555B56]"
                  >
                    您的称呼（选填）
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="例如：陈先生 / 林小姐"
                    className="mt-1.5 h-11 w-full rounded-md border border-[#E4E1D9] bg-[#FAF9F6] px-3.5 text-sm text-[#1A1D1B] placeholder:text-[#6E746F]/70 focus:border-[#1F5E3B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="order-phone"
                    className="block text-xs font-medium text-[#555B56]"
                  >
                    联络电话（选填）
                  </label>
                  <input
                    id="order-phone"
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="例如：012-345 6789"
                    className="tabular-nums mt-1.5 h-11 w-full rounded-md border border-[#E4E1D9] bg-[#FAF9F6] px-3.5 text-sm text-[#1A1D1B] placeholder:text-[#6E746F]/70 focus:border-[#1F5E3B] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="order-city"
                  className="block text-xs font-medium text-[#555B56]"
                >
                  所在城市 / 地区（选填）
                </label>
                <input
                  id="order-city"
                  type="text"
                  value={cityQuery}
                  onChange={(e) => onChangeCity(e.target.value)}
                  placeholder="请输入您的城市，询问是否提供配送服务"
                  className="mt-1.5 h-11 w-full rounded-md border border-[#E4E1D9] bg-[#FAF9F6] px-3.5 text-sm text-[#1A1D1B] placeholder:text-[#6E746F]/70 focus:border-[#1F5E3B] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="order-note"
                  className="block text-xs font-medium text-[#555B56]"
                >
                  备注（选填）
                </label>
                <textarea
                  id="order-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="例如：想询问 2 箱 Maggi Kari 的最新价格"
                  className="mt-1.5 w-full resize-none rounded-md border border-[#E4E1D9] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1A1D1B] placeholder:text-[#6E746F]/70 focus:border-[#1F5E3B] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="mt-5 rounded-md border border-[#E4E1D9] bg-[#FAF9F6] p-4">
                <p className="text-xs font-medium text-[#555B56]">
                  即将发送的 WhatsApp 讯息预览
                </p>
                <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#1A1D1B]">
                  {previewMessage}
                </pre>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#1F5E3B] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#17472C]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>通过 WhatsApp 发送咨询</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#CFCBC0] bg-white px-5 py-2.5 text-sm font-medium text-[#1A1D1B] transition-colors hover:bg-[#F2F0EA]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#1F5E3B]" aria-hidden="true" />
                      <span>已复制内容</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>复制咨询文字</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
