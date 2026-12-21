import { MessageCircle } from 'lucide-react';
import {
  SARAWAK_CITIES,
  STORE_INFO,
  buildOrderMessage,
  buildWhatsAppUrl,
  type SarawakCity,
} from '../data/store';

interface DeliveryCoverageProps {
  cityQuery: string;
  onSelectCity: (cityLabel: string) => void;
}

// Simplified authentic Sarawak state silhouette (equirectangular projection, viewBox 0 0 720 440)
const SARAWAK_OUTLINE_PATH =
  'M 79 304 L 98 337 L 122 332 L 146 334 L 174 342 L 212 348 L 227 327 L 241 295 L 260 268 L 279 247 L 312 234 L 355 228 L 402 209 L 434 184 L 460 158 L 493 108 L 505 92 L 528 96 L 546 108 L 574 87 L 594 65 L 617 72 L 641 61 L 651 108 L 638 154 L 613 196 L 574 247 L 532 285 L 479 327 L 412 340 L 341 365 L 279 395 L 222 401 L 165 403 L 122 379 L 91 354 Z';

export function DeliveryCoverage({
  cityQuery,
  onSelectCity,
}: DeliveryCoverageProps) {
  const waUrl = buildWhatsAppUrl(
    buildOrderMessage({
      items: [],
      cityQuery,
    })
  );

  const handleCityClick = (city: SarawakCity) => {
    onSelectCity(`${city.nameEn}（${city.nameZh}）`);
  };

  return (
    <section
      id="delivery"
      className="bg-rajang-night border-b border-white/10 py-16 text-[#FAF7F0] lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-wider text-[#E8CF84]">
            砂捞越全州地图
          </p>
          <h2 className="font-display text-balance mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            周边城市配送服务
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#C9D8CF] sm:text-[15px]">
            点击地图上的城市或直接联系 WhatsApp，询问您所在的地区是否有提供配送上门服务。
          </p>
        </div>

        {/* Clean full-Sarawak map showing ONLY the cities */}
        <div className="mx-auto mt-10 max-w-4xl rounded-xl border border-white/12 bg-[#091C14]/70 p-4 backdrop-blur-sm sm:p-8">
          <svg
            viewBox="0 0 720 430"
            className="h-auto w-full"
            role="img"
            aria-label="砂捞越地图，仅显示各主要城市名称"
          >
            <path
              d={SARAWAK_OUTLINE_PATH}
              fill="#17402D"
              fillOpacity="0.88"
              stroke="#79B493"
              strokeOpacity="0.55"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />

            {SARAWAK_CITIES.map((city) => {
              const label = `${city.nameEn}（${city.nameZh}）`;
              const isSelected = cityQuery === label;

              return (
                <g
                  key={city.id}
                  onClick={() => handleCityClick(city)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCityClick(city);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`询问 ${city.nameEn} ${city.nameZh} 配送情况`}
                  className="group cursor-pointer"
                >
                  {isSelected && (
                    <circle
                      cx={city.x}
                      cy={city.y}
                      r={12}
                      fill="#F2B705"
                      fillOpacity="0.22"
                    />
                  )}
                  <circle
                    cx={city.x}
                    cy={city.y}
                    r={isSelected ? 5.5 : 4.2}
                    fill={isSelected ? '#F2B705' : '#FAF7F0'}
                    className="transition-all duration-150 group-hover:fill-[#F2B705]"
                  />
                  <text
                    x={city.x + city.dx}
                    y={city.y + city.dy}
                    textAnchor={city.anchor}
                    fill={isSelected ? '#F5C642' : '#FAF7F0'}
                    fontSize={12.5}
                    fontWeight={isSelected ? 700 : 500}
                    className="select-none transition-colors duration-150 group-hover:fill-[#F5C642]"
                  >
                    {city.nameEn}
                  </text>
                  <text
                    x={city.x + city.dx}
                    y={city.y + city.dy + 13}
                    textAnchor={city.anchor}
                    fill={isSelected ? '#F5C642' : '#B7CEC0'}
                    fontSize={10.5}
                    className="select-none transition-colors duration-150 group-hover:fill-[#F5C642]"
                  >
                    {city.nameZh}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Simple open-ended WhatsApp inquiry prompt */}
        <div className="mt-8 flex flex-col items-center justify-center gap-4 text-center">
          <p className="text-sm text-[#D7E4DB]">
            {cityQuery
              ? `已填入「${cityQuery}」，点击下方按钮询问是否提供配送服务`
              : '不确定您的城市是否在配送范围内？欢迎随时留言询问'}
          </p>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#F2B705] px-6 py-2.5 text-sm font-semibold text-[#11241A] transition-colors hover:bg-[#DCA502]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">
              WhatsApp 询问配送（{STORE_INFO.whatsappRaw}）
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
