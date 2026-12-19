import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Gift,
  Heart,
  Home,
  LayoutGrid,
  RefreshCw,
  Search,
  ShieldCheck,
  ShoppingBag,
  Snowflake,
  Sparkles,
  Star,
  Truck,
  X,
} from 'lucide-react';
import { BagDrawer } from './components/BagDrawer';
import { FairyLightsGarland } from './components/FairyLightsGarland';
import { MagicSnowCanvas } from './components/MagicSnowCanvas';
import { MysteryGiftModal } from './components/MysteryGiftModal';
import { ProductModal } from './components/ProductModal';
import {
  BagItem,
  CATEGORIES,
  CategoryId,
  formatARS,
  HOLIDAY_COUPON_CODE,
  Product,
  PRODUCTS,
} from './data/storeData';

export default function App() {
  const [magicOn, setMagicOn] = useState(true);
  const [activeCat, setActiveCat] = useState<CategoryId>('todo');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [sortBy, setSortBy] = useState<'destacados' | 'menor' | 'mayor'>('destacados');

  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [wishlist, setWishlist] = useState<string[]>(['vestido-saten-esmeralda']);
  const [bag, setBag] = useState<BagItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [giftModalOpen, setGiftModalOpen] = useState(false);
  const [couponUnlocked, setCouponUnlocked] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [addedCardId, setAddedCardId] = useState<string | null>(null);

  const catalogRef = useRef<HTMLElement | null>(null);
  const base = import.meta.env.BASE_URL;

  useEffect(() => {
    const anyOverlay = bagOpen || giftModalOpen || Boolean(quickViewProduct);
    document.body.style.overflow = anyOverlay ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [bagOpen, giftModalOpen, quickViewProduct]);

  const totalBagCount = useMemo(
    () => bag.reduce((sum, item) => sum + item.quantity, 0),
    [bag],
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (onlyFavorites && !wishlist.includes(p.id)) return false;
      if (activeCat !== 'todo' && !p.tags.includes(activeCat)) return false;
      if (q && !p.name.toLowerCase().includes(q) && !p.subtitle.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });

    if (sortBy === 'menor') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'mayor') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeCat, searchQuery, onlyFavorites, wishlist, sortBy]);

  const toggleWishlist = (id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const addProductToBag = (
    product: Product,
    size: string,
    colorName: string,
    giftWrap = true,
  ) => {
    const key = `${product.id}::${size}::${colorName}`;
    setBag((prev) => {
      const found = prev.find((i) => i.key === key);
      if (found) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + 1, giftWrap } : i,
        );
      }
      return [
        ...prev,
        {
          key,
          product,
          size,
          colorName,
          quantity: 1,
          giftWrap,
        },
      ];
    });

    setAddedCardId(product.id);
    window.setTimeout(() => {
      setAddedCardId((curr) => (curr === product.id ? null : curr));
    }, 1100);
  };

  const handleQuickCardAdd = (product: Product) => {
    const chosenSize = selectedSizes[product.id] ?? product.sizes[0] ?? 'Único';
    const defaultColor = product.colors[0]?.name ?? 'Clásico';
    addProductToBag(product, chosenSize, defaultColor, true);
  };

  const updateQty = (key: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0),
    );
  };

  const removeBagItem = (key: string) => {
    setBag((prev) => prev.filter((i) => i.key !== key));
  };

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const badgeClasses = (tone?: 'red' | 'green' | 'gold') => {
    if (tone === 'green') return 'bg-[#16A34A] text-white';
    if (tone === 'gold') return 'bg-[#1F2937] text-[#FEF08A]';
    return 'bg-[#C81E32] text-white';
  };

  return (
    <div id="top" className="relative min-h-screen bg-[#F9F8F6] text-[#111827]">
      <MagicSnowCanvas enabled={magicOn} />

      {/* Barra superior promo navideña */}
      <div className="relative z-40 bg-gradient-to-r from-[#15803D] via-[#16A34A] to-[#15803D] px-3.5 py-2 text-[11px] text-white sm:text-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5 font-semibold">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#FEF08A]" />
            {couponUnlocked ? (
              <span className="truncate">
                ¡Cupón {HOLIDAY_COUPON_CODE} (15% OFF) activo!
              </span>
            ) : (
              <>
                <span className="sm:hidden">3 y 6 cuotas s/ interés • Regalo gratis</span>
                <span className="hidden sm:inline">
                  Especial Navidad: 3 y 6 cuotas sin interés + Packaging de regalo gratis
                </span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMagicOn((v) => !v)}
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-white transition hover:bg-white/20"
          >
            <Snowflake className="h-3 w-3 text-[#F5C451]" />
            {magicOn ? 'Magia: ON' : 'Magia: OFF'}
          </button>
        </div>
      </div>

      {/* Header principal (Mobile-First limpio y proporcionado) */}
      <header className="sticky top-0 z-40 border-b border-gray-200/90 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-3.5 py-3 sm:px-6">
          {/* LOGO + "TIENDA" al lado */}
          <a href="#top" className="flex shrink-0 items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#16A34A] to-[#15803D] shadow-xs">
              <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
                <path
                  d="M16 4l3.5 7h-2.3l4 6.5h-2.7L23 25H9l4.5-7.5h-2.7l4-6.5h-2.3L16 4z"
                  fill="#FEF08A"
                />
                <rect x="14.5" y="25" width="3" height="3.5" rx="0.8" fill="#C81E32" />
              </svg>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-extrabold tracking-tight text-[#111827] sm:text-2xl">
                TIENDA
              </span>
              <span className="rounded-md bg-[#FEE2E2] px-1.5 py-0.5 text-[10px] font-extrabold tracking-wider text-[#C81E32] uppercase">
                Navidad
              </span>
            </div>
          </a>

          {/* Buscador desktop */}
          <div className="relative hidden max-w-sm flex-1 md:block">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar sweater, vestido, gift box..."
              className="w-full rounded-full border border-gray-200 bg-[#F9F8F6] py-2 pr-8 pl-10 text-xs font-medium text-[#111827] outline-none transition focus:border-[#15803D] focus:bg-white"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpiar búsqueda"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 text-gray-400 hover:text-gray-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Acciones derecha (compactas en móvil para 0% desborde) */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setGiftModalOpen(true)}
              className="hidden min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E5D3A3] bg-[#FFFBEB] px-3 py-1.5 text-xs font-extrabold text-[#854D0E] transition hover:bg-[#FEF3C7] sm:inline-flex"
            >
              <Gift className="h-4 w-4 text-[#C81E32]" />
              <span>{couponUnlocked ? '15% Activo' : 'Regalo 15%'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setOnlyFavorites((v) => !v);
                scrollToCatalog();
              }}
              aria-label="Ver favoritos"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition sm:h-10 sm:w-10 ${
                onlyFavorites
                  ? 'border-[#C81E32] bg-[#FEE2E2] text-[#C81E32]'
                  : 'border-gray-200 bg-white text-[#111827] hover:border-gray-300'
              }`}
            >
              <Heart className={`h-4 w-4 ${onlyFavorites ? 'fill-[#C81E32]' : ''}`} />
            </button>

            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#15803D] px-3 text-xs font-bold text-white shadow-xs transition hover:bg-[#16A34A] sm:h-10 sm:gap-2 sm:px-4"
            >
              <ShoppingBag className="h-4 w-4 text-[#FEF08A]" />
              <span className="hidden sm:inline">Bolsa</span>
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C81E32] px-1.5 text-[11px] font-extrabold text-white">
                {totalBagCount}
              </span>
            </button>
          </div>
        </div>

        {/* Guirnalda luminosa navideña sutil debajo del header */}
        <FairyLightsGarland enabled={magicOn} />
      </header>

      {/* HERO CAMPAÑA NAVIDAD (Optimizado primero para móvil y espectacular en PC) */}
      <section className="px-3.5 pt-4 pb-6 sm:px-6 sm:pt-7 sm:pb-10">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-[#168A42] via-[#15803D] to-[#116330] text-white shadow-[0_24px_60px_-20px_rgba(21,128,61,0.45)]">
          <div className="grid items-center lg:grid-cols-12">
            {/* Imagen primero en móvil para impacto visual inmediato tipo App de moda */}
            <div className="relative order-1 lg:order-2 lg:col-span-6">
              <img
                src={`${base}images/hero-fashion.jpg`}
                alt="Colección Especial Navidad TIENDA"
                className="aspect-[16/11] w-full object-cover sm:aspect-[16/10] lg:aspect-[5/4] lg:h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#15803D] via-transparent to-transparent lg:hidden" />
              <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1 text-[11px] font-bold text-[#FEF08A] backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-[#FACC15]" />
                Colección cápsula Fiestas 2026
              </div>
            </div>

            {/* Copy y CTAs */}
            <div className="order-2 p-5 sm:p-8 lg:order-1 lg:col-span-6 lg:p-11">
              <span className="hidden items-center gap-1.5 rounded-full border border-[#FEF08A]/40 bg-white/15 px-3 py-1 text-xs font-bold text-[#FEF08A] lg:inline-flex">
                <Sparkles className="h-3.5 w-3.5 text-[#FEF08A]" />
                Edición Especial Nochebuena &amp; Regalos
              </span>

              <h1 className="font-editorial text-3xl leading-[1.08] text-white sm:text-5xl lg:mt-4">
                Vestí la magia de <span className="italic text-[#FEF08A]">estas fiestas.</span>
              </h1>

              <p className="mt-2.5 max-w-md text-xs leading-relaxed text-[#ECFDF5] sm:mt-4 sm:text-sm">
                Prendas de edición limitada, sets listos para regalar bajo el árbol y envío express
                garantizado antes del 24 de diciembre.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
                <button
                  type="button"
                  onClick={scrollToCatalog}
                  className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-xl bg-[#C81E32] px-5 py-3 text-xs font-extrabold text-white shadow-lg transition hover:bg-[#A61627] active:scale-[0.99] sm:text-sm"
                >
                  Explorar Catálogo
                </button>
                <button
                  type="button"
                  onClick={() => setGiftModalOpen(true)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-white px-4 py-3 text-xs font-extrabold text-[#15803D] shadow-sm transition hover:bg-gray-100 active:scale-[0.99] sm:px-5 sm:text-sm"
                >
                  <Gift className="h-4 w-4 text-[#C81E32]" />
                  {couponUnlocked ? 'Ver mi 15% OFF' : 'Abrir Regalo 15%'}
                </button>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-white/20 pt-4 text-center sm:text-left">
                <div>
                  <p className="whitespace-nowrap text-sm font-extrabold text-[#FEF08A] sm:text-base">
                    3 y 6 Cuotas
                  </p>
                  <p className="text-[11px] text-[#DCFCE7]">Sin interés</p>
                </div>
                <div>
                  <p className="whitespace-nowrap text-sm font-extrabold text-[#FEF08A] sm:text-base">
                    Envío 24 hs
                  </p>
                  <p className="text-[11px] text-[#DCFCE7]">Llega p/ Navidad</p>
                </div>
                <div>
                  <p className="whitespace-nowrap text-sm font-extrabold text-[#FEF08A] sm:text-base">
                    Caja Regalo
                  </p>
                  <p className="text-[11px] text-[#DCFCE7]">Sin cargo extra</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATÁLOGO INTERACTIVO MOBILE-FIRST (2 columnas en móvil, 3 en PC) */}
      <section ref={catalogRef} id="catalogo" className="mx-auto max-w-6xl px-3.5 pb-12 sm:px-6">
        {/* Buscador móvil + Orden */}
        <div className="mb-3 flex gap-2 md:hidden">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar prendas..."
              className="h-10 w-full rounded-xl border border-gray-200 bg-white pr-8 pl-9 text-xs font-medium text-[#111827] outline-none focus:border-[#15803D]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Borrar búsqueda"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 text-gray-400"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'destacados' | 'menor' | 'mayor')}
            aria-label="Ordenar productos"
            className="h-10 shrink-0 rounded-xl border border-gray-200 bg-white px-2.5 py-0 text-xs leading-10 font-bold text-[#111827] outline-none focus:border-[#15803D]"
          >
            <option value="destacados">Destacados</option>
            <option value="menor">Menor precio</option>
            <option value="mayor">Mayor precio</option>
          </select>
        </div>

        {/* Encabezado y filtros horizontales deslizables */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-editorial text-2xl text-[#111827] sm:text-3xl">
              {onlyFavorites ? 'Tus Favoritos Guardados' : 'Catálogo Especial Navidad'}
            </h2>
            <p className="text-xs text-gray-500">
              Tocá cualquier prenda para elegir color, talle y packaging de regalo
            </p>
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <span className="text-xs font-semibold text-gray-500">Ordenar:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'destacados' | 'menor' | 'mayor')}
              className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-bold text-[#111827] outline-none focus:border-[#15803D]"
            >
              <option value="destacados">Destacados Navidad</option>
              <option value="menor">Precio: menor a mayor</option>
              <option value="mayor">Precio: mayor a menor</option>
            </select>
          </div>
        </div>

        {/* Barra de categorías scrolleable tipo App nativa */}
        <div className="no-scrollbar -mx-3.5 mt-3.5 flex items-center gap-2 overflow-x-auto px-3.5 pb-1 sm:mx-0 sm:px-0">
          {CATEGORIES.map((cat) => {
            const active = !onlyFavorites && activeCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setOnlyFavorites(false);
                  setActiveCat(cat.id);
                }}
                className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-bold transition ${
                  active
                    ? 'bg-[#15803D] text-white shadow-xs'
                    : 'border border-gray-200 bg-white text-[#1F2937] hover:border-[#15803D]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
          {onlyFavorites && (
            <button
              type="button"
              onClick={() => setOnlyFavorites(false)}
              className="min-h-[36px] shrink-0 whitespace-nowrap rounded-full bg-[#C81E32] px-4 py-1.5 text-xs font-bold text-white"
            >
              ✕ Quitar filtro Favoritos ({wishlist.length})
            </button>
          )}
        </div>

        {/* GRILLA DE PRODUCTOS: 2 columnas en móvil, 3 en desktop */}
        {filteredProducts.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-gray-200 bg-white p-10 text-center">
            <p className="font-editorial text-2xl text-[#111827]">
              No encontramos prendas con ese filtro
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Probá limpiando la búsqueda o volviendo a ver toda la colección navideña.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setOnlyFavorites(false);
                setActiveCat('todo');
              }}
              className="mt-4 inline-flex min-h-[40px] items-center justify-center whitespace-nowrap rounded-xl bg-[#15803D] px-5 py-2 text-xs font-bold text-white hover:bg-[#16A34A]"
            >
              Ver todo el catálogo
            </button>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const wished = wishlist.includes(product.id);
              const activeSize = selectedSizes[product.id] ?? product.sizes[0] ?? 'Único';
              const isJustAdded = addedCardId === product.id;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200/90 bg-white shadow-2xs transition hover:border-gray-300 hover:shadow-md sm:rounded-3xl"
                >
                  {/* Imagen 4:5 */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F2F0EC]">
                    <button
                      type="button"
                      onClick={() => setQuickViewProduct(product)}
                      className="block h-full w-full text-left"
                      aria-label={`Ver detalle de ${product.name}`}
                    >
                      <img
                        src={`${base}${product.image}`}
                        alt={product.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </button>

                    {product.badge && (
                      <span
                        className={`pointer-events-none absolute top-2.5 left-2.5 max-w-[calc(100%-3.25rem)] truncate rounded-md px-2 py-0.5 text-[10px] font-extrabold tracking-wide shadow-xs sm:px-2.5 sm:py-1 sm:text-[11px] ${badgeClasses(
                          product.badgeTone,
                        )}`}
                      >
                        {product.badge}
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={wished ? 'Quitar de favoritos' : 'Agregar a favoritos'}
                      className="absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#111827] shadow-xs backdrop-blur-xs transition hover:scale-105 sm:h-9 sm:w-9"
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          wished ? 'fill-[#C81E32] text-[#C81E32]' : 'text-gray-700'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Cuerpo de tarjeta compacto y prolijo en móvil */}
                  <div className="flex flex-1 flex-col justify-between p-3 sm:p-4">
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <div className="flex items-center gap-1">
                          {product.colors.map((c) => (
                            <span
                              key={c.name}
                              title={c.name}
                              className="h-3 w-3 rounded-full border border-black/15"
                              style={{ backgroundColor: c.hex }}
                            />
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-gray-600">
                          <Star className="h-3 w-3 fill-[#D4A853] text-[#D4A853]" />
                          {product.rating}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setQuickViewProduct(product)}
                        className="mt-1.5 block text-left"
                      >
                        <h3 className="line-clamp-2 min-h-[2.1rem] text-xs leading-snug font-extrabold text-[#111827] group-hover:text-[#C81E32] sm:min-h-0 sm:text-base">
                          {product.name}
                        </h3>
                        <p className="mt-0.5 line-clamp-1 text-[11px] text-gray-500 sm:text-xs">
                          {product.subtitle}
                        </p>
                      </button>

                      <div className="mt-2 flex flex-wrap items-baseline gap-1.5">
                        <span className="text-sm font-extrabold text-[#111827] sm:text-lg">
                          {formatARS(product.price)}
                        </span>
                        {product.oldPrice && (
                          <span className="text-[11px] font-medium text-gray-400 line-through sm:text-xs">
                            {formatARS(product.oldPrice)}
                          </span>
                        )}
                      </div>

                      {/* Selector rápido de talle sin desborde */}
                      <div className="mt-2.5 flex flex-wrap gap-1">
                        {product.sizes.map((s) => {
                          const active = activeSize === s;
                          return (
                            <button
                              key={s}
                              type="button"
                              onClick={() =>
                                setSelectedSizes((prev) => ({ ...prev, [product.id]: s }))
                              }
                              className={`h-6 min-w-[26px] rounded-md border px-1.5 text-[10px] font-bold transition sm:h-7 sm:min-w-[32px] sm:text-xs ${
                                active
                                  ? 'border-[#15803D] bg-[#15803D] text-white'
                                  : 'border-gray-200 bg-[#F9F8F6] text-gray-700 hover:border-[#15803D]'
                              }`}
                            >
                              {s}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleQuickCardAdd(product)}
                      className={`mt-3 inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-extrabold text-white shadow-2xs transition active:scale-[0.98] sm:min-h-[42px] sm:text-sm ${
                        isJustAdded
                          ? 'bg-emerald-600'
                          : 'bg-[#C81E32] hover:bg-[#A61627]'
                      }`}
                    >
                      {isJustAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>En tu bolsa</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="h-3.5 w-3.5" />
                          <span>Agregar</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* BENEFICIOS NAVIDEÑOS COMPACTOS */}
      <section className="border-y border-gray-200 bg-white py-10">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-3.5 sm:grid-cols-3 sm:px-6">
          <div className="flex items-start gap-3.5 rounded-2xl bg-[#F9F8F6] p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#15803D] text-[#FEF08A]">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-[#111827]">Envío Express Garantizado</h3>
              <p className="mt-0.5 text-xs text-gray-600">
                Despachos en el día para que tus regalos lleguen antes de Nochebuena.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl bg-[#F9F8F6] p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C81E32] text-white">
              <Gift className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-[#111827]">Packaging Navideño Gratis</h3>
              <p className="mt-0.5 text-xs text-gray-600">
                Bolsa de regalo + cinta y tarjeta dedicatoria sin cargo en todas tus compras.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl bg-[#F9F8F6] p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#15803D] text-[#FEF08A]">
              <RefreshCw className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-[#111827]">Cambios Fáciles hasta Enero</h3>
              <p className="mt-0.5 text-xs text-gray-600">
                Si regalás un talle y quieren cambiarlo, tienen tiempo hasta el 15 de enero.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER (con pb-24 en móvil para dejar libre la barra de navegación inferior estilo App) */}
      <footer className="bg-gradient-to-r from-[#146C34] via-[#15803D] to-[#146C34] pt-10 pb-24 text-white md:pb-12">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold tracking-tight text-white">TIENDA</span>
              <span className="rounded bg-[#C81E32] px-2 py-0.5 text-[10px] font-bold uppercase">
                Edición Navidad
              </span>
            </div>
            <p className="mt-1.5 text-xs text-[#DCFCE7]">
              Catálogo interactivo mobile-first • Moda, Streetwear &amp; Regalos de Fin de Año.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#DCFCE7]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#FEF08A]" />
              Compra Protegida
            </span>
            <span>• © {new Date().getFullYear()} TIENDA</span>
          </div>
        </div>
      </footer>

      {/* BARRA INFERIOR ESTILO APP NATIVA EN MÓVIL (md:hidden) */}
      <nav
        aria-label="Navegación móvil"
        className="fixed right-0 bottom-0 left-0 z-40 border-t border-gray-200 bg-white/95 px-2 py-1.5 backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-4 gap-1">
          <a
            href="#top"
            onClick={() => {
              setOnlyFavorites(false);
              setActiveCat('todo');
            }}
            className="flex flex-col items-center justify-center rounded-xl py-1 text-[11px] font-bold text-[#15803D]"
          >
            <Home className="h-5 w-5" />
            <span className="mt-0.5">Inicio</span>
          </a>

          <button
            type="button"
            onClick={scrollToCatalog}
            className="flex flex-col items-center justify-center rounded-xl py-1 text-[11px] font-bold text-gray-600 hover:text-[#15803D]"
          >
            <LayoutGrid className="h-5 w-5" />
            <span className="mt-0.5">Catálogo</span>
          </button>

          <button
            type="button"
            onClick={() => setGiftModalOpen(true)}
            className="relative flex flex-col items-center justify-center rounded-xl py-1 text-[11px] font-bold text-[#C81E32]"
          >
            <Gift className="h-5 w-5" />
            <span className="mt-0.5">{couponUnlocked ? '15% Activo' : 'Regalo'}</span>
          </button>

          <button
            type="button"
            onClick={() => setBagOpen(true)}
            className="relative flex flex-col items-center justify-center rounded-xl py-1 text-[11px] font-bold text-gray-700"
          >
            <div className="relative">
              <ShoppingBag className="h-5 w-5 text-[#15803D]" />
              {totalBagCount > 0 && (
                <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C81E32] px-1 text-[10px] font-extrabold text-white">
                  {totalBagCount}
                </span>
              )}
            </div>
            <span className="mt-0.5">Mi Bolsa</span>
          </button>
        </div>
      </nav>

      {/* Modales y Drawers */}
      <MysteryGiftModal
        open={giftModalOpen}
        unlocked={couponUnlocked}
        onUnlock={() => setCouponUnlocked(true)}
        onClose={() => setGiftModalOpen(false)}
      />

      <ProductModal
        product={quickViewProduct}
        wished={quickViewProduct ? wishlist.includes(quickViewProduct.id) : false}
        onToggleWish={toggleWishlist}
        onAdd={addProductToBag}
        onClose={() => setQuickViewProduct(null)}
      />

      <BagDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        items={bag}
        couponApplied={couponUnlocked}
        onApplyCoupon={() => setCouponUnlocked(true)}
        onUpdateQty={updateQty}
        onRemove={removeBagItem}
        onClear={() => setBag([])}
      />
    </div>
  );
}
