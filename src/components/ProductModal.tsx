import React, { useEffect, useState } from 'react';
import { Check, Gift, Heart, ShoppingBag, Star, Truck, X } from 'lucide-react';
import { formatARS, Product } from '../data/storeData';

interface ProductModalProps {
  product: Product | null;
  wished: boolean;
  onToggleWish: (id: string) => void;
  onAdd: (product: Product, size: string, colorName: string, giftWrap: boolean) => void;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  wished,
  onToggleWish,
  onAdd,
  onClose,
}) => {
  const [size, setSize] = useState('');
  const [colorName, setColorName] = useState('');
  const [giftWrap, setGiftWrap] = useState(true);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSize(product.sizes[0] ?? 'Único');
      setColorName(product.colors[0]?.name ?? '');
      setGiftWrap(true);
      setAdded(false);
    }
  }, [product]);

  if (!product) return null;

  const base = import.meta.env.BASE_URL;

  const handleConfirm = () => {
    onAdd(product, size, colorName, giftWrap);
    setAdded(true);
    window.setTimeout(() => {
      onClose();
    }, 650);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Detalle de ${product.name}`}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:max-h-[90vh] sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid sm:grid-cols-12">
          <div className="relative bg-[#F3F2EE] sm:col-span-5">
            <img
              src={`${base}${product.image}`}
              alt={product.name}
              className="h-52 w-full object-cover sm:h-full"
            />
            {product.badge && (
              <span className="absolute top-3 left-3 rounded-lg bg-[#C81E32] px-2.5 py-1 text-[11px] font-extrabold text-white shadow-xs">
                {product.badge}
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar vista rápida"
              className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white sm:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-col justify-between p-5 sm:col-span-7 sm:p-6">
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#15803D]">
                    <Star className="h-3.5 w-3.5 fill-[#D4A853] text-[#D4A853]" />
                    {product.rating} • {product.material}
                  </span>
                  <h3 className="mt-1 font-editorial text-2xl leading-snug text-[#111827]">
                    {product.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar detalle"
                  className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 sm:flex"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-2.5 flex items-baseline gap-2.5">
                <span className="text-2xl font-extrabold text-[#111827]">
                  {formatARS(product.price)}
                </span>
                {product.oldPrice && (
                  <span className="text-sm font-medium text-gray-400 line-through">
                    {formatARS(product.oldPrice)}
                  </span>
                )}
              </div>

              <p className="mt-3 text-xs leading-relaxed text-gray-600">
                {product.description}
              </p>

              {/* Selector de color */}
              <div className="mt-4">
                <p className="text-xs font-bold text-[#111827]">
                  Color: <span className="font-medium text-gray-600">{colorName}</span>
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.colors.map((c) => {
                    const active = c.name === colorName;
                    return (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setColorName(c.name)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                          active
                            ? 'border-[#15803D] bg-[#15803D] text-white'
                            : 'border-gray-200 bg-white text-gray-800 hover:border-gray-400'
                        }`}
                      >
                        <span
                          className={`h-3.5 w-3.5 rounded-full border ${
                            active ? 'border-white ring-2 ring-white/70' : 'border-black/20'
                          }`}
                          style={{ backgroundColor: c.hex }}
                        />
                        {c.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Selector de talle */}
              <div className="mt-4">
                <p className="text-xs font-bold text-[#111827]">Talle disponible:</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.sizes.map((s) => {
                    const active = s === size;
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSize(s)}
                        className={`min-h-[36px] min-w-[44px] rounded-xl border px-3 text-xs font-bold transition ${
                          active
                            ? 'border-[#15803D] bg-[#15803D] text-white'
                            : 'border-gray-200 bg-white text-[#111827] hover:border-gray-400'
                        }`}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Opción de regalo navideño */}
              <label className="mt-4 flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#E5DEC9] bg-[#FBF9F4] p-3 text-xs">
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                  className="h-4 w-4 accent-[#15803D]"
                />
                <Gift className="h-4 w-4 shrink-0 text-[#C81E32]" />
                <span className="font-semibold text-[#111827]">
                  Incluir packaging navideño + tarjeta de regalo (Gratis)
                </span>
              </label>

              <p className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-emerald-700">
                <Truck className="h-3.5 w-3.5" />
                Stock inmediato • Llega antes del 24 de Diciembre
              </p>
            </div>

            <div className="sticky bottom-0 mt-4 flex items-center gap-2.5 border-t border-gray-100 bg-white pt-3">
              <button
                type="button"
                onClick={() => onToggleWish(product.id)}
                aria-label="Guardar en favoritos"
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition ${
                  wished
                    ? 'border-[#C81E32] bg-[#FEE2E2] text-[#C81E32]'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                }`}
              >
                <Heart className={`h-5 w-5 ${wished ? 'fill-[#C81E32]' : ''}`} />
              </button>

              <button
                type="button"
                onClick={handleConfirm}
                className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-3 text-sm font-bold text-white shadow-md transition active:scale-[0.99] ${
                  added ? 'bg-emerald-600' : 'bg-[#C81E32] hover:bg-[#A61627]'
                }`}
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4" />
                    ¡Agregado!
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    Agregar a Mi Bolsa
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
