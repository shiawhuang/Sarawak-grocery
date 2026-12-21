import { STORE_INFO } from '../data/store';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#091F15] text-[#D7E4DB]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="flex items-start gap-4">
            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#F2B705]/30 shadow-lg shadow-black/25">
              <img
                src={STORE_INFO.logoUrl}
                alt={`${STORE_INFO.name} 品牌标志`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="font-display text-lg font-bold text-[#FAF7F0]">
                {STORE_INFO.name}
              </p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#B6C9BE]">
                主营正版 Maggi Kari 咖喱快熟面与 Sunlight Lime 800ml 青柠洗洁精，价格与周边城市配送服务详情欢迎咨询 WhatsApp。
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2 text-sm text-[#B6C9BE] md:items-end">
            <a
              href={`https://wa.me/${STORE_INFO.whatsappIntl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="tabular-nums font-semibold text-[#F5C642] underline-offset-4 hover:underline"
            >
              WhatsApp: {STORE_INFO.whatsappRaw}
            </a>
            <div className="flex flex-wrap gap-5 pt-1 text-xs">
              <a href="#products" className="hover:text-white">
                精选商品
              </a>
              <a href="#delivery" className="hover:text-white">
                配送范围
              </a>
              <a href="#order" className="hover:text-white">
                订购流程
              </a>
              <a href="#contact" className="hover:text-white">
                联络我们
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-[#8FA89B]">
          <p className="tabular-nums">
            © {year} {STORE_INFO.name} · 砂捞越周边城市配送服务
          </p>
        </div>
      </div>
    </footer>
  );
}
