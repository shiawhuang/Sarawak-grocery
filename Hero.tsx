import { ArrowDownRight, MessageCircle } from 'lucide-react';
import {
  PRODUCTS,
  STORE_INFO,
  buildOrderMessage,
  buildWhatsAppUrl,
} from '../data/store';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  cityQuery: string;
}

export function Hero({ cityQuery }: HeroProps) {
  const quickWaUrl = buildWhatsAppUrl(
    buildOrderMessage({
      items: [],
      cityQuery,
    })
  );

  return (
    <section
      id="top"
      className="bg-sarawak-hero relative overflow-hidden text-[#FAF7F0]"
    >
      <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-16 lg:pt-18">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: High-contrast editorial headline + custom brand logo badge on deep emerald */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <div className="mb-5 flex items-center gap-4">
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-[#F2B705]/40 shadow-xl shadow-black/30 sm:h-28 sm:w-28">
                <ResilientImage
                  src={STORE_INFO.logoUrl}
                  alt={`${STORE_INFO.name} 品牌标志`}
                  fallbackLabel={STORE_INFO.name}
                  accentHex="#1F5E3B"
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="text-xs font-medium leading-relaxed tracking-wider text-[#E8CF84]">
                砂捞越中区
                <br />
                零售与整箱批发
              </p>
            </div>

            <h1 className="font-display text-balance text-[clamp(2.25rem,4vw,3.45rem)] font-bold leading-[1.18] tracking-tight text-white">
              家常必备好物，
              <span className="text-[#F5C642]">一箱直达家门</span>
            </h1>

            <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.78] text-[#D7E4DB] sm:text-base">
              专营正版 <strong className="font-semibold text-white">Maggi Kari</strong>{' '}
              咖喱快熟面与{' '}
              <strong className="font-semibold text-white">Sunlight Lime 800ml</strong>{' '}
              青柠洗洁精。支持零售与整箱批发，提供砂捞越周边城市配送服务。
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#products"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-[#F2B705] px-6 py-2.5 text-sm font-semibold text-[#11241A] transition-colors duration-150 hover:bg-[#DCA502]"
              >
                <span>选购商品</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={quickWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap border-b border-white/35 px-1 py-2 text-sm font-medium text-[#FAF7F0] transition-colors hover:border-[#F2B705] hover:text-[#F5C642]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">WhatsApp {STORE_INFO.whatsappRaw}</span>
              </a>
            </div>
          </div>

          {/* Right column: Dual luminous studio pedestals for authentic packshots */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {PRODUCTS.map((product) => (
              <a
                key={product.id}
                href={`#product-${product.id}`}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-xl p-5 shadow-2xl shadow-black/25 transition-transform duration-200 ease-out hover:-translate-y-1 ${product.stageClass}`}
              >
                <div className="flex items-center justify-between text-xs font-medium text-[#444A45]">
                  <span>{product.categoryLabel}</span>
                  <span className="font-semibold text-[#18201B]">
                    价格咨询 WhatsApp
                  </span>
                </div>

                <div className="my-3 flex aspect-square w-full items-center justify-center p-2 sm:my-4">
                  <ResilientImage
                    src={product.imageUrl}
                    alt={product.imageAlt}
                    fallbackLabel={`${product.name} ${product.subtitle}`}
                    accentHex={product.accentHex}
                    loading="eager"
                    className="h-full w-full object-contain mix-blend-multiply transition-transform duration-300 ease-out group-hover:scale-[1.05]"
                  />
                </div>

                <div className="border-t border-black/10 pt-3">
                  <p className="text-base font-bold tracking-tight text-[#18201B]">
                    {product.name}{' '}
                    <span className="font-medium text-[#444A45]">
                      {product.subtitle}
                    </span>
                  </p>
                  <p className="mt-0.5 text-xs text-[#4C534E]">
                    {product.variants.pack.label} / {product.variants.carton.label} · 价格咨询 WhatsApp
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Full-width hairline facts strip below split hero */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-white/15 pt-8 sm:grid-cols-3 sm:gap-8">
          <div>
            <p className="tabular-nums text-2xl font-semibold tracking-tight text-[#FAF7F0]">
              2 款正版主打
            </p>
            <p className="mt-1 text-sm text-[#C8D8CE]">
              Maggi Kari 与 Sunlight Lime 800ml 长期现货
            </p>
          </div>
          <div>
            <p className="text-2xl font-semibold tracking-tight text-[#FAF7F0]">
              周边城市配送服务
            </p>
            <p className="mt-1 text-sm text-[#C8D8CE]">
              具体配送范围欢迎联系 WhatsApp 询问
            </p>
          </div>
          <div>
            <p className="tabular-nums text-2xl font-semibold tracking-tight text-[#F5C642]">
              {STORE_INFO.whatsappRaw}
            </p>
            <p className="mt-1 text-sm text-[#C8D8CE]">
              价格咨询 WhatsApp、确认存货与配送时间
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
