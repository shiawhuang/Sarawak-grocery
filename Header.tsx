import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { STORE_INFO } from '../data/store';

interface HeaderProps {
  totalItems: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#products', label: '精选商品' },
  { href: '#delivery', label: '配送范围' },
  { href: '#order', label: '订购流程' },
  { href: '#contact', label: '联络我们' },
];

export function Header({ totalItems, onOpenCart }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0C2B1E]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark + single-line wordmark */}
        <a
          href="#top"
          className="font-display group inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-xl font-bold tracking-tight text-[#FAF7F0] transition-colors hover:text-[#F2B705]"
        >
          <span className="h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#F2B705]/45 bg-[#0C2B1E] shadow-sm">
            <img
              src={STORE_INFO.logoUrl}
              alt={`${STORE_INFO.name} Logo`}
              referrerPolicy="no-referrer"
              className="h-full w-full scale-[1.52] object-cover object-center transition-transform duration-200 group-hover:scale-[1.6]"
            />
          </span>
          <span>{STORE_INFO.name}</span>
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="主导航"
          className="hidden items-center gap-7 text-sm font-medium text-[#D5E3DA] md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap underline-offset-8 transition-colors hover:text-white hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-md bg-[#F2B705] px-4 py-2 text-sm font-semibold text-[#11241A] transition-colors duration-150 hover:bg-[#DCA502]"
            aria-label={`打开购物清单，当前共 ${totalItems} 件`}
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>购物清单</span>
            {totalItems > 0 && (
              <span className="tabular-nums text-[#11241A]/85">({totalItems})</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-md border border-white/20 text-[#FAF7F0] transition-colors hover:bg-white/10 md:hidden"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? '关闭菜单' : '打开菜单'}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="移动端导航"
          className="border-t border-white/10 bg-[#0B2419] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col divide-y divide-white/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center text-sm font-medium text-[#FAF7F0] transition-colors hover:text-[#F2B705]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
